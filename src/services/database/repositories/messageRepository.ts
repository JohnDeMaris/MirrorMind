/**
 * Message Repository
 * Handles all database operations for messages
 */

import { supabase } from '../client.js';
import type { Message } from '../../../models/database.types.js';

export const messageRepository = {
  /**
   * Save a message to the database
   */
  async saveMessage(params: {
    userId: string;
    role: 'user' | 'assistant';
    content: string;
    tags?: string[];
    frameworkUsed?: string;
    sessionType?: string;
  }): Promise<Message> {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        user_id: params.userId,
        role: params.role,
        content: params.content,
        tags: params.tags || [],
        framework_used: params.frameworkUsed,
        session_type: params.sessionType
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  /**
   * Get recent messages for a user
   * Returns messages in chronological order (oldest first)
   */
  async getRecentMessages(userId: string, limit: number = 10): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data || []).reverse(); // Return in chronological order
  },

  /**
   * Full-text search across user's messages
   */
  async searchMessages(userId: string, query: string, limit: number = 20): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('user_id', userId)
      .textSearch('search_vector', query, { type: 'websearch' })
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data || [];
  },

  /**
   * Get messages by session type
   */
  async getBySessionType(userId: string, sessionType: string, limit: number = 10): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('user_id', userId)
      .eq('session_type', sessionType)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data || [];
  }
};
