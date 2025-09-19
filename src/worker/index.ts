import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { AppointmentSchema, TestimonialSchema } from "../shared/types";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
  getCurrentUser,
} from "@getmocha/users-service/backend";
import { getCookie, setCookie } from "hono/cookie";

const app = new Hono<{ Bindings: Env }>();

// Authentication endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  try {
    const redirectUrl = await getOAuthRedirectUrl('google', {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });

    return c.json({ redirectUrl }, 200);
  } catch (error) {
    console.error('Error getting OAuth redirect URL:', error);
    return c.json({ error: 'Failed to get OAuth redirect URL' }, 500);
  }
});

app.post("/api/sessions", async (c) => {
  try {
    const body = await c.req.json();

    if (!body.code) {
      return c.json({ error: "No authorization code provided" }, 400);
    }

    console.log('Attempting to exchange code for session token...');
    const sessionToken = await exchangeCodeForSessionToken(body.code, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });

    setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      path: "/",
      sameSite: "none",
      secure: true,
      maxAge: 60 * 24 * 60 * 60, // 60 days
    });

    console.log('Session token exchange successful');
    return c.json({ success: true }, 200);
  } catch (error) {
    console.error('Error in session creation:', error);
    return c.json({ error: 'Authentication failed. Please try again.' }, 500);
  }
});

app.get("/api/users/me", async (c) => {
  try {
    const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);
    
    if (!sessionToken) {
      return c.json({ error: "No session token found" }, 401);
    }

    const user = await getCurrentUser(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });

    if (!user) {
      return c.json({ error: "Invalid session" }, 401);
    }

    return c.json(user);
  } catch (error) {
    console.error('Error fetching current user:', error);
    return c.json({ error: "Authentication failed" }, 401);
  }
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Get testimonials
app.get("/api/testimonials", async (c) => {
  try {
    const result = await c.env.DB.prepare(
      "SELECT * FROM testimonials WHERE is_featured = 1 ORDER BY created_at DESC"
    ).all();
    
    const testimonials = result.results.map(row => TestimonialSchema.parse(row));
    return c.json(testimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return c.json({ error: "Failed to fetch testimonials" }, 500);
  }
});

// Book appointment
app.post("/api/appointments", zValidator("json", AppointmentSchema), async (c) => {
  try {
    const data = c.req.valid("json");
    
    // Check if user is authenticated to link appointment
    let userId = null;
    const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);
    if (sessionToken) {
      try {
        const user = await getCurrentUser(sessionToken, {
          apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
          apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
        });
        if (user) {
          userId = user.id;
        }
      } catch (error) {
        // User not authenticated, continue without linking
      }
    }
    
    const result = await c.env.DB.prepare(`
      INSERT INTO appointments (patient_name, phone, email, appointment_date, appointment_time, service_type, notes, status, user_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)
    `).bind(
      data.patient_name,
      data.phone,
      data.email,
      data.appointment_date,
      data.appointment_time,
      data.service_type,
      data.notes || null,
      userId
    ).run();

    if (result.success) {
      return c.json({ 
        success: true, 
        message: "Appointment booked successfully!",
        appointmentId: result.meta.last_row_id 
      });
    } else {
      throw new Error("Failed to insert appointment");
    }
  } catch (error) {
    console.error("Error booking appointment:", error);
    return c.json({ error: "Failed to book appointment" }, 500);
  }
});

// Helper function to check authentication
const requireAuth = async (c: any) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);
  
  if (!sessionToken) {
    return { error: "No session token found", status: 401 as const };
  }

  try {
    const user = await getCurrentUser(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });

    if (!user) {
      return { error: "Invalid session", status: 401 as const };
    }

    return { user };
  } catch (error) {
    console.error('Error fetching current user:', error);
    return { error: "Authentication failed", status: 401 as const };
  }
};

// Patient portal endpoints (protected)
app.get("/api/patient/appointments", async (c) => {
  try {
    const authResult = await requireAuth(c);
    if ('error' in authResult) {
      return c.json({ error: authResult.error }, authResult.status);
    }

    const user = authResult.user;
    const result = await c.env.DB.prepare(
      "SELECT * FROM appointments WHERE user_id = ? ORDER BY appointment_date DESC, appointment_time DESC"
    ).bind(user.id).all();
    
    return c.json(result.results);
  } catch (error) {
    console.error("Error fetching patient appointments:", error);
    return c.json({ error: "Failed to fetch appointments" }, 500);
  }
});

app.get("/api/patient/treatment-history", async (c) => {
  try {
    const authResult = await requireAuth(c);
    if ('error' in authResult) {
      return c.json({ error: authResult.error }, authResult.status);
    }

    const user = authResult.user;
    const result = await c.env.DB.prepare(
      "SELECT * FROM treatment_history WHERE user_id = ? ORDER BY treatment_date DESC"
    ).bind(user.id).all();
    
    return c.json(result.results);
  } catch (error) {
    console.error("Error fetching treatment history:", error);
    return c.json({ error: "Failed to fetch treatment history" }, 500);
  }
});

app.delete("/api/patient/appointments/:id", async (c) => {
  try {
    const authResult = await requireAuth(c);
    if ('error' in authResult) {
      return c.json({ error: authResult.error }, authResult.status);
    }

    const user = authResult.user;
    const appointmentId = c.req.param("id");
    
    // Verify the appointment belongs to the user
    const appointment = await c.env.DB.prepare(
      "SELECT * FROM appointments WHERE id = ? AND user_id = ?"
    ).bind(appointmentId, user.id).first();
    
    if (!appointment) {
      return c.json({ error: "Appointment not found" }, 404);
    }
    
    // Update status to cancelled instead of deleting
    const result = await c.env.DB.prepare(
      "UPDATE appointments SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?"
    ).bind(appointmentId, user.id).run();
    
    if (result.success) {
      return c.json({ success: true, message: "Appointment cancelled successfully" });
    } else {
      throw new Error("Failed to cancel appointment");
    }
  } catch (error) {
    console.error("Error cancelling appointment:", error);
    return c.json({ error: "Failed to cancel appointment" }, 500);
  }
});

export default app;
