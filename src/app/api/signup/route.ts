import { NextResponse } from 'next/server';
import db from '../../../lib/db';
import bcrypt from 'bcrypt';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    // Check if user already exists
    const existingUser = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate a recovery key
    const recoveryKey = crypto.randomBytes(32).toString('hex');

    // Insert the new user into the database
    const stmt = db.prepare('INSERT INTO users (name, email, password, recovery_key) VALUES (?, ?, ?, ?)');
    stmt.run(name, email, hashedPassword, recoveryKey);

    return NextResponse.json({ recoveryKey });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
