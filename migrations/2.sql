
CREATE TABLE testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  patient_name TEXT NOT NULL,
  rating INTEGER NOT NULL,
  review_text TEXT NOT NULL,
  service_type TEXT,
  is_featured BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO testimonials (patient_name, rating, review_text, service_type, is_featured) VALUES
('Sarah Johnson', 5, 'Dr. Smith and the team provided exceptional care during my dental cleaning. The office is modern and comfortable, and they made me feel at ease throughout the entire visit.', 'Teeth Cleaning', 1),
('Michael Chen', 5, 'Outstanding cosmetic dentistry work! My smile transformation exceeded all expectations. The staff was professional and the results speak for themselves.', 'Cosmetic Dentistry', 1),
('Emily Rodriguez', 5, 'Great experience with my root canal treatment. What I thought would be painful was actually comfortable thanks to their gentle approach and modern techniques.', 'Root Canal', 1);
