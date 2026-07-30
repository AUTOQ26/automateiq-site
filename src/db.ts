import { neon } from "@neondatabase/serverless";
import type { NeonQueryFunction } from "@neondatabase/serverless";

const DATABASE_URL = process.env.DATABASE_URL;

let _sql: NeonQueryFunction | null = null;
let _schemaInitialized = false;

function getSql(): NeonQueryFunction | null {
  if (!DATABASE_URL) return null;
  if (!_sql) {
    _sql = neon(DATABASE_URL);
  }
  return _sql;
}

export async function sql<T = any>(
  strings: TemplateStringsArray,
  ...values: any[]
): Promise<T[]> {
  const fn = getSql();
  if (!fn) {
    console.warn("DATABASE_URL not set — query skipped");
    return [];
  }
  // Ensure schema exists before first query
  if (!_schemaInitialized) {
    await initSchema();
  }
  return fn(strings as any, ...values) as Promise<T[]>;
}

export async function initSchema(): Promise<boolean> {
  const fn = getSql();
  if (!fn) return false;
  if (_schemaInitialized) return true;

  try {
    await fn`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT DEFAULT '',
        message TEXT DEFAULT '',
        source TEXT DEFAULT 'website',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        status TEXT DEFAULT 'new'
      )
    `;
    await fn`
      CREATE TABLE IF NOT EXISTS onboarding (
        id SERIAL PRIMARY KEY,
        company_name TEXT NOT NULL DEFAULT '',
        website TEXT DEFAULT '',
        industry TEXT DEFAULT '',
        company_size TEXT DEFAULT '',
        current_tools TEXT DEFAULT '',
        pain_point_1 TEXT DEFAULT '',
        pain_point_2 TEXT DEFAULT '',
        pain_point_3 TEXT DEFAULT '',
        contact_name TEXT DEFAULT '',
        contact_email TEXT DEFAULT '',
        contact_phone TEXT DEFAULT '',
        deadlines TEXT DEFAULT '',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    await fn`
      CREATE TABLE IF NOT EXISTS support_tickets (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL DEFAULT '',
        description TEXT DEFAULT '',
        priority TEXT DEFAULT 'normal',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        status TEXT DEFAULT 'open'
      )
    `;
    _schemaInitialized = true;
    return true;
  } catch (err) {
    console.error("Failed to initialize database schema:", err);
    return false;
  }
}

export function hasDb(): boolean {
  return !!DATABASE_URL;
}
