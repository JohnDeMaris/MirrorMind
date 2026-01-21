# Specification: Database Setup

## Overview

**Topic of Concern:** PostgreSQL database schema and Supabase integration

**Job to Be Done:** When building features that need persistence, I want a properly configured database with typed queries, so I can store and retrieve user data reliably.

## Context

MirrorMind uses Supabase (hosted PostgreSQL) for data persistence. This spec covers the database client setup, schema definition, and migrations. The schema supports users, messages, commitments, book frameworks, and user profiles.

## Requirements

### Functional Requirements

1. **[REQ-001]** Supabase client setup
   - Configured Supabase JS client
   - Connection pooling for production
   - Health check for database connectivity

2. **[REQ-002]** Users table
   ```sql
   users (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     telegram_id BIGINT UNIQUE NOT NULL,
     created_at TIMESTAMPTZ DEFAULT now(),
     onboarding_completed BOOLEAN DEFAULT false,
     subscription_status TEXT DEFAULT 'trial',
     subscription_expires_at TIMESTAMPTZ,
     settings JSONB DEFAULT '{}'
   )
   ```

3. **[REQ-003]** Messages table with full-text search
   ```sql
   messages (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
     content TEXT NOT NULL,
     created_at TIMESTAMPTZ DEFAULT now(),
     session_type TEXT,
     topics TEXT[],
     frameworks_referenced TEXT[]
   )
   -- Full-text search index
   CREATE INDEX messages_search_idx ON messages
     USING GIN (to_tsvector('english', content));
   ```

4. **[REQ-004]** Commitments table
   ```sql
   commitments (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     message_id UUID REFERENCES messages(id),
     content TEXT NOT NULL,
     due_date DATE,
     status TEXT DEFAULT 'pending',
     followed_up_at TIMESTAMPTZ,
     created_at TIMESTAMPTZ DEFAULT now()
   )
   ```

5. **[REQ-005]** User profiles table
   ```sql
   user_profiles (
     user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
     challenge_tolerance INT DEFAULT 3,
     reflection_preference TEXT DEFAULT 'mixed',
     primary_focus TEXT,
     motivational_style TEXT DEFAULT 'mixed',
     preferred_times JSONB DEFAULT '{}',
     framework_affinity JSONB DEFAULT '{}',
     updated_at TIMESTAMPTZ DEFAULT now()
   )
   ```

6. **[REQ-006]** Books and frameworks tables
   ```sql
   books (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     title TEXT NOT NULL,
     author TEXT NOT NULL,
     summary TEXT,
     core_thesis TEXT,
     created_at TIMESTAMPTZ DEFAULT now()
   )

   frameworks (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     book_id UUID REFERENCES books(id),
     name TEXT NOT NULL,
     description TEXT,
     principles JSONB,
     triggers TEXT[],
     application_prompts TEXT[],
     example_dialogues JSONB
   )
   ```

7. **[REQ-007]** Type-safe database queries
   - Generated TypeScript types from schema
   - Repository pattern for data access

### Non-Functional Requirements

- **Performance:** Queries should complete in < 100ms for typical operations
- **Security:** Use Row Level Security (RLS) for user data isolation

## User Stories

### Story 1: Store User Message
**As a** system
**I want** to persist user messages
**So that** conversation history is maintained

**Acceptance Criteria:**
- Given valid message data, when saving, then message is persisted with timestamp
- Given message with topics, when saving, then topics are indexed for search
- Given search query, when searching messages, then full-text search returns matches

## Technical Notes

- Use Supabase JS client, not direct PostgreSQL
- Consider Prisma or Drizzle for type generation
- Seed data for books/frameworks included

## Out of Scope

- Vector embeddings (V2 feature)
- Real-time subscriptions (not needed for MVP)

## Open Questions

- [ ] Prisma vs Drizzle vs raw Supabase? (Default: Supabase JS with generated types)
