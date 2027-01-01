-- Separate from anonymous engagement counts. No names, contacts, IPs or challenge tokens.
CREATE TABLE IF NOT EXISTS game_feedback (
  id TEXT PRIMARY KEY,
  game TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('review','idea','bug','caregiver')),
  rating INTEGER CHECK(rating BETWEEN 1 AND 5),
  message TEXT NOT NULL CHECK(length(message) BETWEEN 10 AND 600),
  created_day TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','reviewed')),
  CHECK((kind='review' AND rating IS NOT NULL) OR (kind!='review' AND rating IS NULL)),
  CHECK((game='orbi-blocks-kids' AND kind='caregiver') OR (game!='orbi-blocks-kids' AND kind!='caregiver')),
  CHECK(status!='approved' OR kind IN ('review','idea'))
);
CREATE INDEX IF NOT EXISTS feedback_public ON game_feedback(game,status,created_day DESC);
CREATE INDEX IF NOT EXISTS feedback_queue ON game_feedback(status,created_day DESC);
CREATE INDEX IF NOT EXISTS feedback_daily ON game_feedback(created_day);
