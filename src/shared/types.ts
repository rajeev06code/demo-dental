import z from "zod";

export const AppointmentSchema = z.object({
  id: z.number().optional(),
  patient_name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  appointment_date: z.string().min(1, "Date is required"),
  appointment_time: z.string().min(1, "Time is required"),
  service_type: z.string().min(1, "Service type is required"),
  notes: z.string().optional(),
  status: z.string().optional(),
  user_id: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export type AppointmentType = z.infer<typeof AppointmentSchema>;

export const TestimonialSchema = z.object({
  id: z.number(),
  patient_name: z.string(),
  rating: z.number().min(1).max(5),
  review_text: z.string(),
  service_type: z.string().nullable(),
  is_featured: z.number().int(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type TestimonialType = z.infer<typeof TestimonialSchema>;
