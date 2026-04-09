import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const tasks = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC').all();
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, type, schedule, platform } = body;
    
    const stmt = db.prepare('INSERT INTO tasks (title, type, schedule, platform) VALUES (?, ?, ?, ?)');
    const info = stmt.run(title, type, schedule || null, platform || null);
    
    return NextResponse.json({ id: info.lastInsertRowid, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}
