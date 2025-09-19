// app/api/notes/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { getDB } from '@/lib/db';

// GET - List all notes for the current tenant
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const db = await getDB();
  const notes = await db.all(
    'SELECT * FROM notes WHERE tenant_id = ? ORDER BY created_at DESC',
    [session.user.tenantId]
  );
  
  return NextResponse.json(notes);
}

// POST - Create a new note
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Check note limit for free plan
  if (session.user.tenantPlan === 'free') {
    const db = await getDB();
    const noteCount = await db.get(
      'SELECT COUNT(*) as count FROM notes WHERE tenant_id = ?',
      [session.user.tenantId]
    );
    
    if (noteCount.count >= 3) {
      return NextResponse.json(
        { error: 'Free plan limited to 3 notes. Upgrade to Pro.' },
        { status: 403 }
      );
    }
  }
  
  const { title, content } = await request.json();
  const db = await getDB();
  
  const result = await db.run(
    'INSERT INTO notes (title, content, tenant_id, created_by) VALUES (?, ?, ?, ?)',
    [title, content, session.user.tenantId, parseInt(session.user.id)]
  );
  
  return NextResponse.json({ id: result.lastID, title, content });
}