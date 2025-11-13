const sqlite3 = require('sqlite3').verbose();
const DB_PATH = process.env.DB_PATH || './db/contentgrade.db';
const db = new sqlite3.Database(DB_PATH);

function savePlan(niche, planJson) {
  return new Promise((resolve, reject) => {
    db.run("INSERT INTO plans (niche, plan_json) VALUES (?,?)", [niche, planJson], function(err) {
      if (err) return reject(err);
      resolve(this.lastID);
    });
  });
}

function getPlan(id) {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM plans WHERE id = ?", [id], (err,row)=>{
      if (err) return reject(err);
      resolve(row);
    });
  });
}

module.exports = { savePlan, getPlan };
