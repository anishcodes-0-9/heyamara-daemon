import sqlite3 from "sqlite3";
import { log } from "../logging/logger";

export let db: sqlite3.Database;

export async function initDB() {
  db = new sqlite3.Database("heyamara.db");

  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS rules (
        id TEXT PRIMARY KEY,
        description TEXT,
        rule_json TEXT
      )
    `);
    db.run(`
  CREATE TABLE IF NOT EXISTS file_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp INTEGER,
    path TEXT,
    event TEXT
  )
`);
  });

  log("Database initialized");
}
