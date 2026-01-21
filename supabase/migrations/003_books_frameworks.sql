-- Books and Frameworks tables
-- Migration: 003_books_frameworks.sql

-- Books table
CREATE TABLE IF NOT EXISTS books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  summary TEXT,
  key_concepts TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Frameworks table
CREATE TABLE IF NOT EXISTS frameworks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id UUID REFERENCES books(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  triggers TEXT[] NOT NULL DEFAULT '{}',
  principles JSONB NOT NULL DEFAULT '[]'::jsonb,
  application_prompts TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS frameworks_book_id_idx ON frameworks (book_id);
CREATE INDEX IF NOT EXISTS frameworks_triggers_idx ON frameworks USING GIN (triggers);
