// app/api/tenants/[slug]/upgrade/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { getDB } from '@/lib/db';

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Only admins can upgrade
  if (session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
  }
  
  // Verify the tenant slug matches
  if (session.user.tenantSlug !== params.slug) {
    return NextResponse.json({ error: 'Tenant mismatch' }, { status: 403 });
  }
  
  const db = await getDB();
  await db.run(
    'UPDATE tenants SET plan = ? WHERE id = ?',
    ['pro', session.user.tenantId]
  );
  
  return NextResponse.json({ success: true, plan: 'pro' });
}