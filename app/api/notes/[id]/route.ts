// app/api/notes/[id]/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { getDB } from '@/lib/db';

// GET - Get a specific note
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const db = await getDB();
  const note = await db.get(
    'SELECT * FROM notes WHERE id = ? AND tenant_id = ?',
    [params.id, session.user.tenantId]
  );
  
  if (!note) {
    return NextResponse.json({ error: 'Note not found' }, { status: 404 });
  }
  
  return NextResponse.json(note);
}

// PUT - Update a note
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const { title, content } = await request.json();
  const db = await getDB();
  
  const result = await db.run(
    'UPDATE notes SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND tenant_id = ?',
    [title, content, params.id, session.user.tenantId]
  );
  
  if (result.changes === 0) {
    return NextResponse.json({ error: 'Note not found' }, { status: 404 });
  }
  
  return NextResponse.json({ id: params.id, title, content });
}

// DELETE - Delete a note
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const db = await getDB();
  const result = await db.run(
    'DELETE FROM notes WHERE id = ? AND tenant_id = ?',
    [params.id, session.user.tenantId]
  );
  
  if (result.changes === 0) {
    return NextResponse.json({ error: 'Note not found' }, { status: 404 });
  }
  
  return NextResponse.json({ success: true });
}