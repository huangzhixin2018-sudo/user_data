import db from './db.js';
import { generateUniqueUid } from './uid.js';

export function createUser(nickname) {
  if (!nickname || typeof nickname !== 'string') {
    throw new Error('nickname is required');
  }
  const cleanNickname = nickname.trim();
  if (!cleanNickname) {
    throw new Error('nickname cannot be empty');
  }

  const uid = generateUniqueUid();
  const insert = db.prepare(`
    INSERT INTO users (uid, nickname)
    VALUES (?, ?)
  `);
  const result = insert.run(uid, cleanNickname);

  return {
    id: result.lastInsertRowid,
    uid,
    nickname: cleanNickname,
    created_at: new Date().toISOString(),
  };
}

export function getUserByUid(uid) {
  if (!uid || typeof uid !== 'string') {
    throw new Error('uid is required');
  }
  const record = db
    .prepare(
      `
      SELECT uid, nickname, created_at
      FROM users
      WHERE uid = ?
    `,
    )
    .get(uid.trim());
  return record ?? null;
}

export function listUsers(limit = 20, offset = 0) {
  return db
    .prepare(
      `
      SELECT uid, nickname, created_at
      FROM users
      ORDER BY created_at DESC
      LIMIT ?
      OFFSET ?
    `,
    )
    .all(limit, offset);
}

