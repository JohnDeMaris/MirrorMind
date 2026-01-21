/**
 * Subscription Gate Middleware
 * Blocks messages from users with expired subscriptions or exhausted trials
 */

import { Context, MiddlewareFn } from 'telegraf';
import { logger } from '../utils/logger.js';

/**
 * Middleware that checks subscription status before allowing messages through.
 *
 * - Allows active subscriptions through
 * - Allows trial users with remaining messages through
 * - Blocks expired/cancelled subscriptions with renewal prompt
 * - Blocks exhausted trials with subscription prompt
 */
export const subscriptionGate: MiddlewareFn<Context> = async (ctx, next) => {
  // Skip if user identification middleware didn't run or failed
  if (!ctx.dbUser) {
    return next();
  }

  const { subscriptionStatus, trialMessagesRemaining } = ctx.dbUser;

  // Block expired or cancelled subscriptions
  if (subscriptionStatus === 'expired' || subscriptionStatus === 'cancelled') {
    logger.info(
      { userId: ctx.dbUser.id, status: subscriptionStatus },
      'Blocked message from expired subscription'
    );
    await ctx.reply(
      'Your subscription has expired. Please renew to continue using MirrorMind. Use /subscription to manage your plan.'
    );
    return;
  }

  // Block exhausted trials
  if (subscriptionStatus === 'trial' && trialMessagesRemaining <= 0) {
    logger.info(
      { userId: ctx.dbUser.id, trialMessagesRemaining },
      'Blocked message from exhausted trial'
    );
    await ctx.reply(
      'Your trial has ended. Subscribe to continue your personal development journey! Use /subscription to get started.'
    );
    return;
  }

  return next();
};
