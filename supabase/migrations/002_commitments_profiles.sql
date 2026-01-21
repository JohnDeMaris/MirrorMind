-- Migration: 002_commitments_profiles
-- Description: Add user_profiles and commitments tables

-- User profiles table (1:1 with users)
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  challenge_tolerance INTEGER DEFAULT 3 CHECK (challenge_tolerance BETWEEN 1 AND 5),
  primary_focus TEXT CHECK (primary_focus IN ('career', 'health', 'relationships', 'growth')),
  motivational_style TEXT DEFAULT 'mixed' CHECK (motivational_style IN ('toward', 'away', 'mixed')),
  preferred_frameworks TEXT[] DEFAULT '{}',
  reflection_times JSONB DEFAULT '{"morning": "08:00", "evening": "20:00"}'::jsonb,
  onboarding_complete BOOLEAN DEFAULT FALSE,
  onboarding_step INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Commitments table
CREATE TABLE IF NOT EXISTS commitments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'abandoned')),
  due_date DATE,
  reminder_frequency TEXT CHECK (reminder_frequency IN ('daily', 'weekly', 'none')),
  source_message_id UUID REFERENCES messages(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS user_profiles_user_id_idx ON user_profiles (user_id);
CREATE INDEX IF NOT EXISTS commitments_user_id_idx ON commitments (user_id);
CREATE INDEX IF NOT EXISTS commitments_status_idx ON commitments (status);

-- Updated_at trigger for user_profiles
CREATE TRIGGER user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
