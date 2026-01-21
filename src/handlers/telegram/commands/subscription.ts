/**
 * MirrorMind Subscription Command Handler
 * Handles /subscription command for displaying subscription status and upgrade options
 */

import type { Context } from 'telegraf';
import { createCheckoutSession } from '../../../services/subscription/stripeService.js';
import { logger } from '../../../utils/logger.js';

/**
 * Extended context with database user
 */
interface SubscriptionContext extends Context {
  dbUser?: {
    id: string;
    telegramId: number;
    subscriptionStatus: 'trial' | 'active' | 'cancelled' | 'expired';
    trialMessagesRemaining: number;
    subscriptionExpiresAt?: Date;
  };
}

/**
 * Handle the /subscription command
 * Shows subscription status and provides upgrade link
 * @param ctx - Telegraf context with database user
 */
export async function handleSubscription(ctx: SubscriptionContext): Promise<void> {
  if (!ctx.dbUser) {
    await ctx.reply('Please start a conversation first with /start.');
    return;
  }

  const { subscriptionStatus, trialMessagesRemaining } = ctx.dbUser;

  let statusMessage = '';
  if (subscriptionStatus === 'active') {
    statusMessage = '✅ Your subscription is active.';
  } else if (subscriptionStatus === 'trial') {
    statusMessage = `🎁 You are on a free trial. ${trialMessagesRemaining} messages remaining.`;
  } else if (subscriptionStatus === 'cancelled') {
    statusMessage = '⚠️ Your subscription has been cancelled.';
  } else {
    statusMessage = '⚠️ Your subscription has expired.';
  }

  try {
    const checkoutUrl = await createCheckoutSession(
      ctx.dbUser.id,
      ctx.dbUser.telegramId,
      'monthly'
    );

    await ctx.reply(
      `${statusMessage}\n\n` +
        `Subscription Plans:\n` +
        `• Monthly: $9.99/month\n` +
        `• Annual: $99/year (save 17%)\n\n` +
        `Subscribe here: ${checkoutUrl}`
    );
  } catch (error) {
    logger.error({ error, userId: ctx.dbUser.id }, 'Failed to create checkout session');
    await ctx.reply(
      `${statusMessage}\n\n` +
        `Unable to generate subscription link at this time. Please try again later.`
    );
  }
}

export default { handleSubscription };
