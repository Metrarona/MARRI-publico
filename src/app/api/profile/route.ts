import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import db from '../../../lib/db';

const JWT_SECRET = 'your-super-secret-key'; // Use an environment variable in production!

export async function GET(request: Request) {
  try {
    console.log('Fetching profile...');
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('Unauthorized: No token');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    console.log('Decoded token:', decoded);

    const user = db.prepare('SELECT id, name, email, level, xp FROM users WHERE id = ?').get(decoded.id) as any;
    console.log('User from DB:', user);

    if (!user) {
      console.log('User not found');
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const completedModules = db.prepare('SELECT COUNT(*) as count FROM user_performance WHERE user_id = ?').get(user.id) as any;
    const completedLessons = db.prepare('SELECT COUNT(*) as count FROM user_lessons WHERE user_id = ?').get(user.id) as any;
    const approvedQuizzes = db.prepare('SELECT COUNT(*) as count FROM user_performance WHERE user_id = ? AND score >= 70').get(user.id) as any;

    const stats = [
      { label: 'Módulos Concluídos', value: completedModules.count, color: 'text-purple-500' },
      { label: 'Lições Concluídas', value: completedLessons.count, color: 'text-blue-500' },
      { label: 'Pontos de XP', value: user.xp, color: 'text-indigo-500' },
      { label: 'Quiz Aprovados', value: approvedQuizzes.count, color: 'text-green-500' },
    ];
    console.log('Stats:', stats);

    return NextResponse.json({ user: { ...user, stats } });

  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
