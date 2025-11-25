import crypto from 'crypto';
import db from './db.js';

const UID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const UID_LENGTH = parseInt(process.env.UID_LENGTH ?? '8', 10);
const MAX_RETRIES = 5;

function randomUid() {
  const bytes = crypto.randomBytes(UID_LENGTH);
  let uid = '';
  for (let i = 0; i < UID_LENGTH; i += 1) {
    const index = bytes[i] % UID_ALPHABET.length;
    uid += UID_ALPHABET[index];
  }
  return uid;
}

export function generateUniqueUid() {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt += 1) {
    const uid = randomUid();
    const existing = db
      .prepare('SELECT 1 FROM users WHERE uid = ?')
      .get(uid);
    if (!existing) {
      return uid;
    }
  }
  throw new Error('Failed to generate unique UID after multiple attempts');
}

