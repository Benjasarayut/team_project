const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

/** ---------- SQLite (optional) ---------- */
const sqlite3 = require("sqlite3").verbose();
const sqlitePath =
  process.env.SQLITE_DB_PATH ||
  path.join(__dirname, "../database/sqlite/wallboard.db");

let sqliteStatus = "not_configured";
let sqliteDb;

try {
  sqliteDb = new sqlite3.Database(sqlitePath, (err) => {
    if (err) {
      sqliteStatus = "failed";
      console.error("SQLite error:", err.message);
    } else {
      sqliteStatus = "connected";
      console.log("✅ Connected to SQLite:", sqlitePath);
      // สร้างตารางถ้ายังไม่มี (กันพลาด)
      sqliteDb.run(
        `CREATE TABLE IF NOT EXISTS agents (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          code TEXT UNIQUE,
          name TEXT,
          status TEXT DEFAULT 'offline'
        )`
      );
    }
  });
} catch (e) {
  sqliteStatus = "failed";
}

/** ---------- MongoDB (optional) ---------- */
const { MongoClient } = require("mongodb");
let mongoStatus = "not_configured";
let mongoClient;

async function initMongo() {
  if (!process.env.MONGODB_URI) return;
  try {
    mongoClient = new MongoClient(process.env.MONGODB_URI);
    await mongoClient.connect();
    mongoStatus = "connected";
    console.log("✅ Connected to MongoDB");
  } catch (e) {
    mongoStatus = "failed";
    console.error("MongoDB error:", e.message);
  }
}
initMongo();

/** ---------- Routes ---------- */
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/test/database", (req, res) => {
  res.json({
    sqlite: sqliteStatus,
    mongodb: mongoStatus,
    sampleData: "available"
  });
});

// ตัวอย่าง auth (mock)
app.post("/api/auth/login", (req, res) => {
  const { code } = req.body || {};
  if (["AG001", "AG002", "SP001", "SP002"].includes(code)) {
    return res.json({ success: true, role: code.startsWith("SP") ? "supervisor" : "agent" });
  }
  return res.status(401).json({ success: false, message: "Invalid code" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
