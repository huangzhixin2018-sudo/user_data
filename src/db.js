import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_FILENAME = process.env.SQLITE_DB_FILE ?? 'sleep_uid.db';
const DATA_DIR = process.env.SQLITE_DB_DIR ?? './storage';

function ensureStorageDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

ensureStorageDir();

const dbPath = path.resolve(DATA_DIR, DB_FILENAME);
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    uid TEXT NOT NULL UNIQUE,
    nickname TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export default db;

