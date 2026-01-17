CREATE TABLE IF NOT EXISTS merchants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS deals (
  id TEXT PRIMARY KEY,
  merchant_id TEXT NOT NULL REFERENCES merchants(id),
  title TEXT NOT NULL,
  total_vouchers INT NOT NULL,
  valid_until TIMESTAMP NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  long DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS claims (
  id UUID PRIMARY KEY,
  deal_id TEXT NOT NULL REFERENCES deals(id),
  user_id TEXT NOT NULL,
  voucher_code TEXT UNIQUE NOT NULL,
  claimed_at TIMESTAMP DEFAULT NOW(),
  UNIQUE (deal_id, user_id)
);