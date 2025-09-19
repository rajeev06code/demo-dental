
ALTER TABLE appointments ADD COLUMN user_id TEXT;

CREATE TABLE treatment_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  patient_name TEXT NOT NULL,
  treatment_type TEXT NOT NULL,
  treatment_date DATE NOT NULL,
  dentist_name TEXT DEFAULT 'Dr. Sarah Smith',
  notes TEXT,
  cost TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
