import Database from 'better-sqlite3';
import path from 'path';

// Define the path to the database file
const dbPath = path.resolve(process.cwd(), 'local.db');

// Create a new database instance
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

// Create the users table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    recovery_key TEXT NOT NULL
  )
`);

// Add level and xp columns to users table if they don't exist
try {
  db.exec("ALTER TABLE users ADD COLUMN level TEXT DEFAULT 'Iniciante'");
} catch (error) {
  if (!error.message.includes('duplicate column name')) {
    throw error;
  }
}
try {
  db.exec("ALTER TABLE users ADD COLUMN xp INTEGER DEFAULT 0");
} catch (error) {
  if (!error.message.includes('duplicate column name')) {
    throw error;
  }
}

// Create the user_performance table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS user_performance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    module_id TEXT NOT NULL,
    score INTEGER,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )
`);

// Create the user_lessons table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS user_lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    lesson_id TEXT NOT NULL,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )
`);

export default db;
