/**
 * Database types for MirrorMind
 * These interfaces match the Supabase/PostgreSQL schema
 */

export type SubscriptionStatus = 'trial' | 'active' | 'expired' | 'cancelled';
export type MessageRole = 'user' | 'assistant';
export type PrimaryFocus = 'career' | 'health' | 'relationships' | 'growth';
export type MotivationalStyle = 'toward' | 'away' | 'mixed';
export type CommitmentStatus = 'active' | 'completed' | 'abandoned';
export type ReminderFrequency = 'daily' | 'weekly' | 'none';

export interface ReflectionTimes {
  morning: string;
  evening: string;
}

export interface User {
  id: string;
  telegram_id: number;
  username: string | null;
  first_name: string | null;
  subscription_status: SubscriptionStatus;
  subscription_expires_at: string | null;
  trial_messages_remaining: number;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  user_id: string;
  role: MessageRole;
  content: string;
  tags: string[];
  framework_used: string | null;
  session_type: string | null;
  search_vector?: string; // Generated column, read-only
  created_at: string;
}

// Insert types (without auto-generated fields)
export interface UserInsert {
  telegram_id: number;
  username?: string | null;
  first_name?: string | null;
  subscription_status?: SubscriptionStatus;
  subscription_expires_at?: string | null;
  trial_messages_remaining?: number;
}

export interface MessageInsert {
  user_id: string;
  role: MessageRole;
  content: string;
  tags?: string[];
  framework_used?: string | null;
  session_type?: string | null;
}

// Update types (all fields optional)
export interface UserUpdate {
  username?: string | null;
  first_name?: string | null;
  subscription_status?: SubscriptionStatus;
  subscription_expires_at?: string | null;
  trial_messages_remaining?: number;
}

export interface MessageUpdate {
  content?: string;
  tags?: string[];
  framework_used?: string | null;
  session_type?: string | null;
}

// User Profile types
export interface UserProfile {
  id: string;
  user_id: string;
  challenge_tolerance: number;
  primary_focus: PrimaryFocus | null;
  motivational_style: MotivationalStyle;
  preferred_frameworks: string[];
  reflection_times: ReflectionTimes;
  onboarding_complete: boolean;
  onboarding_step: number;
  created_at: string;
  updated_at: string;
}

export interface UserProfileInsert {
  user_id: string;
  challenge_tolerance?: number;
  primary_focus?: PrimaryFocus | null;
  motivational_style?: MotivationalStyle;
  preferred_frameworks?: string[];
  reflection_times?: ReflectionTimes;
  onboarding_complete?: boolean;
  onboarding_step?: number;
}

export interface UserProfileUpdate {
  challenge_tolerance?: number;
  primary_focus?: PrimaryFocus | null;
  motivational_style?: MotivationalStyle;
  preferred_frameworks?: string[];
  reflection_times?: ReflectionTimes;
  onboarding_complete?: boolean;
  onboarding_step?: number;
}

// Commitment types
export interface Commitment {
  id: string;
  user_id: string;
  content: string;
  status: CommitmentStatus;
  due_date: string | null;
  reminder_frequency: ReminderFrequency | null;
  source_message_id: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface CommitmentInsert {
  user_id: string;
  content: string;
  status?: CommitmentStatus;
  due_date?: string | null;
  reminder_frequency?: ReminderFrequency | null;
  source_message_id?: string | null;
}

export interface CommitmentUpdate {
  content?: string;
  status?: CommitmentStatus;
  due_date?: string | null;
  reminder_frequency?: ReminderFrequency | null;
  completed_at?: string | null;
}

// Book types
export interface Book {
  id: string;
  title: string;
  author: string;
  summary: string | null;
  key_concepts: string[] | null;
  created_at: string;
}

export interface BookInsert {
  title: string;
  author: string;
  summary?: string | null;
  key_concepts?: string[] | null;
}

export interface BookUpdate {
  title?: string;
  author?: string;
  summary?: string | null;
  key_concepts?: string[] | null;
}

// Framework types
export interface Framework {
  id: string;
  book_id: string | null;
  name: string;
  description: string | null;
  triggers: string[];
  principles: any[];
  application_prompts: string[] | null;
  created_at: string;
}

export interface FrameworkInsert {
  book_id?: string | null;
  name: string;
  description?: string | null;
  triggers?: string[];
  principles?: any[];
  application_prompts?: string[] | null;
}

export interface FrameworkUpdate {
  book_id?: string | null;
  name?: string;
  description?: string | null;
  triggers?: string[];
  principles?: any[];
  application_prompts?: string[] | null;
}
