/**
 * User Identification Middleware
 * Extracts Telegram user, looks up or creates DB user
 */

import { Context, MiddlewareFn } from 'telegraf';
import { userRepository } from '../services/database/index.js';
import { logger } from '../utils/logger.js';

/**
 * Database user information attached to context
 */
export interface DbUser {
  id: string;
  telegramId: number;
  subscriptionStatus: string;
  trialMessagesRemaining: number;
}

// Extend Telegraf context to include our user
declare module 'telegraf' {
  interface Context {
    dbUser?: DbUser;
  }
}

/**
 * Middleware that identifies the user from Telegram context
 * and attaches database user information to the context.
 *
 * - Creates new users automatically on first message
 * - Looks up existing users by telegram_id
 * - Attaches user context for downstream handlers
 */
export const userIdentification: MiddlewareFn<Context> = async (ctx, next) => {
  const telegramUser = ctx.from;

  if (!telegramUser) {
    logger.warn('No user in context');
    return next();
  }

  try {
    const user = await userRepository.getOrCreate(
      telegramUser.id,
      telegramUser.username,
      telegramUser.first_name
    );

    ctx.dbUser = {
      id: user.id,
      telegramId: user.telegram_id,
      subscriptionStatus: user.subscription_status,
      trialMessagesRemaining: user.trial_messages_remaining
    };

    logger.debug({ userId: user.id, telegramId: telegramUser.id }, 'User identified');
  } catch (error) {
    logger.error({ error, telegramId: telegramUser.id }, 'Failed to identify user');
  }

  return next();
};
