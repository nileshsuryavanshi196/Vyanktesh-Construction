-- ==============================================================
-- Vyanktesh Construction - Cloudflare D1 Initial Migration
-- ==============================================================

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT,
  preferred_date TEXT,
  time_slot TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'New', -- 'New', 'Contacted', 'Quoted', 'Won', 'Lost'
  total_estimate REAL DEFAULT 0,
  email_status TEXT DEFAULT 'pending', -- 'sent', 'failed', 'pending'
  admin_notes TEXT
);

CREATE TABLE IF NOT EXISTS enquiry_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  enquiry_id TEXT NOT NULL,
  service_id TEXT NOT NULL,
  title TEXT NOT NULL,
  quantity REAL NOT NULL DEFAULT 1,
  unit TEXT,
  price REAL,
  notes TEXT,
  FOREIGN KEY (enquiry_id) REFERENCES enquiries(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiry_items_enquiry_id ON enquiry_items(enquiry_id);
