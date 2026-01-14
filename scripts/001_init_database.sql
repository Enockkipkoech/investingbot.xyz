-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  comment TEXT NOT NULL,
  avatar TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample testimonials
INSERT INTO testimonials (id, name, role, rating, comment) VALUES
  ('test1', 'Sarah Johnson', 'Day Trader', 5, 'InvestigBot has completely transformed my trading strategy. The AI insights are incredibly accurate and have helped me make more informed decisions.'),
  ('test2', 'Michael Chen', 'Investment Analyst', 5, 'The advanced analytics and real-time data have given me a significant edge in the market. Highly recommended for serious traders.'),
  ('test3', 'Emily Roberts', 'Portfolio Manager', 5, 'Outstanding platform! The automated trading features have saved me countless hours while improving my returns.');
