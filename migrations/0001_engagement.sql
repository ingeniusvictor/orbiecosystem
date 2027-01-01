-- Dedicated D1 database. No personal identifiers, IPs, click logs or cookies.
CREATE TABLE IF NOT EXISTS daily_engagement (
  day TEXT NOT NULL,
  metric TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 0 CHECK (total >= 0),
  PRIMARY KEY (day, metric)
) WITHOUT ROWID;
