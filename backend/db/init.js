const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const DB_PATH = process.env.DB_PATH || './db/contentgrade.db';
const DIR = require('path').dirname(DB_PATH);
if (!fs.existsSync(DIR)) fs.mkdirSync(DIR, { recursive: true });
const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    niche TEXT,
    plan_json TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  console.log("DB initialized at", DB_PATH);
  db.close();
});
