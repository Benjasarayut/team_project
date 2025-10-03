-- ใช้กับ SQLite
PRAGMA foreign_keys = ON;

-- ตารางผู้ควบคุม (Supervisor)
CREATE TABLE IF NOT EXISTS supervisors (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  code      TEXT NOT NULL UNIQUE,
  name      TEXT NOT NULL
);

-- ตารางเอเจนต์ (Agent)
CREATE TABLE IF NOT EXISTS agents (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  code      TEXT NOT NULL UNIQUE,
  name      TEXT NOT NULL,
  status    TEXT DEFAULT 'offline'   -- online | offline | busy | break | wrapup
);
