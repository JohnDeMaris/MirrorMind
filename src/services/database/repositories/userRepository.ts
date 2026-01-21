/**
 * User Repository
 * CRUD operations for user management
 */

import { supabase } from '../client.js';
import type { User, SubscriptionStatus } from '../../../models/database.types.js';

export const userRepository = {
  /**
   * Create user from telegram data
   */
  async createUser(telegramId: number, username?: string, firstName?: string): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert({
        telegram_id: telegramId,
        username: username ?? null,
        first_name: firstName ?? null
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  /**
   * Get user by telegram ID
   */
  async getByTelegramId(telegramId: number): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('telegram_id', telegramId)
      .single();
    // PGRST116 = no rows returned
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  /**
   * Get or create user (upsert pattern)
   */
  async getOrCreate(telegramId: number, username?: string, firstName?: string): Promise<User> {
    const existing = await this.getByTelegramId(telegramId);
    if (existing) return existing;
    return this.createUser(telegramId, username, firstName);
  },

  /**
   * Update subscription status
   */
  async updateSubscription(
    userId: string,
    status: SubscriptionStatus,
    expiresAt?: Date
  ): Promise<void> {
    const { error } = await supabase
      .from('users')
      .update({
        subscription_status: status,
        subscription_expires_at: expiresAt?.toISOString() ?? null
      })
      .eq('id', userId);
    if (error) throw error;
  },

  /**
   * Decrement trial messages remaining
   * Returns updated count
   */
  async decrementTrialMessages(userId: string): Promise<number> {
    const { data, error } = await supabase
      .rpc('decrement_trial_messages', { user_id: userId });
    if (error) throw error;
    return data;
  },

  /**
   * Get user by internal UUID
   */
  async getById(userId: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  /**
   * Check if user has active subscription or trial messages
   */
  async canSendMessage(userId: string): Promise<boolean> {
    const user = await this.getById(userId);
    if (!user) return false;

    // Active subscription
    if (user.subscription_status === 'active') {
      if (!user.subscription_expires_at) return true;
      return new Date(user.subscription_expires_at) > new Date();
    }

    // Trial with messages remaining
    if (user.subscription_status === 'trial' && user.trial_messages_remaining > 0) {
      return true;
    }

    return false;
  }
};
