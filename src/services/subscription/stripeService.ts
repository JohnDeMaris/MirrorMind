/**
 * MirrorMind Stripe Service
 * Handles Stripe subscription management and webhook processing
 */

import Stripe from 'stripe';
import { config } from '../../config/index.js';
import { userRepository } from '../database/index.js';
import { logger } from '../../utils/logger.js';

const stripe = new Stripe(config.stripe.secretKey, {
  apiVersion: '2025-02-24.acacia'
});

export const PRICE_IDS = {
  monthly: process.env.STRIPE_MONTHLY_PRICE_ID || 'price_monthly',
  annual: process.env.STRIPE_ANNUAL_PRICE_ID || 'price_annual'
};

/**
 * Create a Stripe checkout session for subscription
 * @param userId - Internal user UUID
 * @param telegramId - Telegram user ID
 * @param plan - Subscription plan (monthly or annual)
 * @returns Checkout session URL
 */
export async function createCheckoutSession(
  userId: string,
  telegramId: number,
  plan: 'monthly' | 'annual'
): Promise<string> {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price: PRICE_IDS[plan],
        quantity: 1
      }
    ],
    mode: 'subscription',
    success_url: `${process.env.APP_URL || 'https://t.me/MirrorMindBot'}?success=true`,
    cancel_url: `${process.env.APP_URL || 'https://t.me/MirrorMindBot'}?canceled=true`,
    metadata: {
      userId,
      telegramId: telegramId.toString()
    }
  });

  return session.url || '';
}

/**
 * Handle Stripe webhook events
 * @param event - Stripe event object
 */
export async function handleWebhookEvent(event: Stripe.Event): Promise<void> {
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      if (userId) {
        // Set expiration to 30 days from now for monthly subscriptions
        await userRepository.updateSubscription(
          userId,
          'active',
          new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        );
        logger.info({ userId }, 'Subscription activated');
      }
      break;
    }
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      const userId = subscription.metadata?.userId;
      if (userId) {
        await userRepository.updateSubscription(userId, 'cancelled');
        logger.info({ userId }, 'Subscription cancelled');
      }
      break;
    }
    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice;
      logger.warn({ customerId: invoice.customer }, 'Payment failed');
      break;
    }
    default:
      logger.debug({ eventType: event.type }, 'Unhandled Stripe event');
  }
}

/**
 * Construct and verify a Stripe webhook event from raw payload
 * @param payload - Raw request body
 * @param signature - Stripe signature header
 * @returns Verified Stripe event
 */
export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string
): Stripe.Event {
  return stripe.webhooks.constructEvent(
    payload,
    signature,
    config.stripe.webhookSecret
  );
}

export default {
  createCheckoutSession,
  handleWebhookEvent,
  constructWebhookEvent,
  PRICE_IDS
};
