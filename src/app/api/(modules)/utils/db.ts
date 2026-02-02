import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { open, type Database } from 'sqlite';
import sqlite3 from 'sqlite3';

import { DB_PATH } from './resolvePath';

let dbInstance: Database | null = null;

export async function getDb(): Promise<Database> {
  if (dbInstance) return dbInstance;

  const dbFilePath = join(DB_PATH, 'database.db');

  await mkdir(DB_PATH, { recursive: true });

  const db = await open({
    filename: dbFilePath,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS topics (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL UNIQUE,
      created_at  INTEGER NOT NULL
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      sender      TEXT NOT NULL,
      content     TEXT NOT NULL,
      timestamp   INTEGER NOT NULL,
      reply_id    INTEGER,
      topic_id    INTEGER NOT NULL,
      FOREIGN KEY(reply_id) REFERENCES messages(id) ON DELETE SET NULL,
      FOREIGN KEY(topic_id) REFERENCES topics(id) ON DELETE CASCADE
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS attachments (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id    INTEGER NOT NULL,
      filename      TEXT NOT NULL,
      original_name TEXT NOT NULL,
      mime_type     TEXT NOT NULL,
      size          INTEGER NOT NULL,
      created_at    INTEGER NOT NULL,
      FOREIGN KEY(message_id) REFERENCES messages(id) ON DELETE CASCADE
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      auth_key   TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      lastseen   INTEGER NOT NULL DEFAULT -1
    );
  `);

  dbInstance = db;
  return db;
}

export async function closeDb(): Promise<void> {
  if (!dbInstance) return;
  try {
    await dbInstance.close();
  } finally {
    dbInstance = null;
  }
}
