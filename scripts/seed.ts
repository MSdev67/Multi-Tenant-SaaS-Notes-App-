// scripts/seed.ts
import { getDB } from '@/lib/db';
import bcrypt from 'bcryptjs';

async function seed() {
  const db = await getDB();
  
  // Create tenants
  await db.run(
    'INSERT OR IGNORE INTO tenants (slug, name) VALUES (?, ?)',
    ['acme', 'Acme Corp']
  );
  
  await db.run(
    'INSERT OR IGNORE INTO tenants (slug, name) VALUES (?, ?)',
    ['globex', 'Globex Inc']
  );
  
  // Get tenant IDs
  const acme = await db.get('SELECT id FROM tenants WHERE slug = ?', ['acme']);
  const globex = await db.get('SELECT id FROM tenants WHERE slug = ?', ['globex']);
  
  // Hash password
  const hashedPassword = await bcrypt.hash('password', 10);
  
  // Create users for Acme
  await db.run(
    'INSERT OR IGNORE INTO users (email, password, role, tenant_id) VALUES (?, ?, ?, ?)',
    ['admin@acme.test', hashedPassword, 'admin', acme.id]
  );
  
  await db.run(
    'INSERT OR IGNORE INTO users (email, password, role, tenant_id) VALUES (?, ?, ?, ?)',
    ['user@acme.test', hashedPassword, 'member', acme.id]
  );
  
  // Create users for Globex
  await db.run(
    'INSERT OR IGNORE INTO users (email, password, role, tenant_id) VALUES (?, ?, ?, ?)',
    ['admin@globex.test', hashedPassword, 'admin', globex.id]
  );
  
  await db.run(
    'INSERT OR IGNORE INTO users (email, password, role, tenant_id) VALUES (?, ?, ?, ?)',
    ['user@globex.test', hashedPassword, 'member', globex.id]
  );
  
  console.log('Database seeded successfully!');
}

seed().catch(console.error);