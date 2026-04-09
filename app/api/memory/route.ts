import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const memory = db.prepare('SELECT * FROM memory ORDER BY created_at DESC').all();
    return NextResponse.json(memory);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch memory' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content, tags } = body;
    
    const stmt = db.prepare('INSERT INTO memory (title, content, tags) VALUES (?, ?, ?)');
    const info = stmt.run(title, content, tags || null);
    
    return NextResponse.json({ id: info.lastInsertRowid, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save memory' }, { status: 500 });
  }
}
