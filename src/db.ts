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
    // pgvector extension + document_chunks table for RAG demo
    await fn`CREATE EXTENSION IF NOT EXISTS vector`;
    await fn`
      CREATE TABLE IF NOT EXISTS document_chunks (
        id SERIAL PRIMARY KEY,
        document_name TEXT NOT NULL,
        section TEXT NOT NULL DEFAULT '',
        content TEXT NOT NULL,
        embedding vector(1536),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    // HNSW index for fast cosine similarity search — only create if not present
    try {
      await fn`
        CREATE INDEX IF NOT EXISTS doc_chunks_embedding_idx
        ON document_chunks USING hnsw (embedding vector_cosine_ops)
      `;
    } catch {
      // HNSW may fail on empty tables; harmless — reindex after seeding
      console.warn("HNSW index creation skipped (table may be empty)");
    }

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

// ── RAG similarity search ──

export interface SimilarChunk {
  id: number;
  document_name: string;
  section: string;
  content: string;
  similarity: number;
}

/**
 * Search document_chunks by cosine similarity against a query embedding.
 * Passes the embedding as a pgvector-formatted string ('[0.1, 0.2, ...]')
 * so it can be cast to vector inside the query.
 */
export async function searchSimilarChunks(
  embedding: number[],
  limit: number = 3
): Promise<SimilarChunk[]> {
  const fn = getSql();
  if (!fn) {
    console.warn("DATABASE_URL not set — similarity search skipped");
    return [];
  }
  if (!_schemaInitialized) {
    await initSchema();
  }
  const embStr = `[${embedding.join(",")}]`;
  // neon() only supports tagged-template calls; embed the vector string directly
  // with the ::vector cast so pgvector parses it correctly.
  const rows = await (fn as any)`
    SELECT id, document_name, section, content,
           1 - (embedding <=> ${embStr}::vector) AS similarity
    FROM document_chunks
    ORDER BY embedding <=> ${embStr}::vector
    LIMIT ${limit}
  `;
  return (rows || []) as SimilarChunk[];
}

/**
 * Insert a chunk with its embedding into document_chunks.
 */
export async function insertChunk(
  documentName: string,
  section: string,
  content: string,
  embedding: number[]
): Promise<void> {
  const fn = getSql();
  if (!fn) return;
  if (!_schemaInitialized) {
    await initSchema();
  }
  const embStr = `[${embedding.join(",")}]`;
  await (fn as any)`
    INSERT INTO document_chunks (document_name, section, content, embedding)
    VALUES (${documentName}, ${section}, ${content}, ${embStr}::vector)
  `;
}

/**
 * Count chunks in document_chunks (for seed idempotency checks).
 */
export async function countChunks(): Promise<number> {
  const fn = getSql();
  if (!fn) return 0;
  if (!_schemaInitialized) {
    await initSchema();
  }
  const rows = await (fn as any)`SELECT COUNT(*)::int AS cnt FROM document_chunks`;
  return rows?.[0]?.cnt ?? 0;
}
