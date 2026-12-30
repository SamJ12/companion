-- The database of Browse (Cloudflare D1, "companion-browse"). Already applied; kept here so it can be made again.
CREATE TABLE IF NOT EXISTS makers (id TEXT PRIMARY KEY, name TEXT NOT NULL, main_character TEXT, tip_url TEXT, role TEXT NOT NULL DEFAULT 'member', created_at INTEGER NOT NULL DEFAULT (unixepoch()));
CREATE TABLE IF NOT EXISTS characters (id TEXT PRIMARY KEY, maker_id TEXT NOT NULL REFERENCES makers(id), name TEXT NOT NULL, about TEXT NOT NULL DEFAULT '', profile TEXT NOT NULL DEFAULT '{}', topics TEXT NOT NULL DEFAULT '[]', adult INTEGER NOT NULL DEFAULT 0, original_maker TEXT, license TEXT, model_key TEXT NOT NULL, model_bytes INTEGER NOT NULL, model_sha256 TEXT, cover_key TEXT, version INTEGER NOT NULL DEFAULT 1, status TEXT NOT NULL DEFAULT 'draft', downloads INTEGER NOT NULL DEFAULT 0, rating_sum INTEGER NOT NULL DEFAULT 0, rating_count INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL DEFAULT (unixepoch()), updated_at INTEGER NOT NULL DEFAULT (unixepoch()));
CREATE TABLE IF NOT EXISTS ratings (character_id TEXT NOT NULL REFERENCES characters(id) ON DELETE CASCADE, rater_id TEXT NOT NULL, stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5), created_at INTEGER NOT NULL DEFAULT (unixepoch()), PRIMARY KEY (character_id, rater_id));
CREATE TABLE IF NOT EXISTS got (character_id TEXT NOT NULL REFERENCES characters(id) ON DELETE CASCADE, device TEXT NOT NULL, PRIMARY KEY (character_id, device));
CREATE TABLE IF NOT EXISTS devices (key_hash TEXT PRIMARY KEY, code TEXT NOT NULL, maker_id TEXT REFERENCES makers(id), created_at INTEGER NOT NULL DEFAULT (unixepoch()));
CREATE TABLE IF NOT EXISTS prints (print TEXT PRIMARY KEY, maker_id TEXT NOT NULL REFERENCES makers(id), created_at INTEGER NOT NULL DEFAULT (unixepoch()));
CREATE INDEX IF NOT EXISTS characters_new ON characters(status, created_at DESC);
CREATE INDEX IF NOT EXISTS characters_popular ON characters(status, downloads DESC);
CREATE INDEX IF NOT EXISTS characters_maker ON characters(maker_id);
INSERT OR IGNORE INTO makers (id, name, main_character, role) VALUES ('sam', 'Sam', 'shibu', 'dev');
