CREATE TABLE results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  input TEXT NOT NULL,
  judgment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
