/**
 * MirrorMind Stripe Webhook Route
 * Handles incoming Stripe webhook events
 */

import { Router, raw } from 'express';
import {
  handleWebhookEvent,
  constructWebhookEvent
} from '../services/subscription/stripeService.js';
import { logger } from '../utils/logger.js';

const router = Router();

/**
 * Stripe webhook endpoint
 * Uses raw body parser for signature verification
 */
router.post('/stripe-webhook', raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.headers['stripe-signature'] as string;

  if (!signature) {
    logger.warn('Stripe webhook received without signature');
    res.status(400).send('Missing stripe-signature header');
    return;
  }

  try {
    const event = constructWebhookEvent(req.body, signature);
    logger.debug({ eventType: event.type, eventId: event.id }, 'Stripe webhook received');

    await handleWebhookEvent(event);
    res.json({ received: true });
  } catch (error) {
    logger.error({ error }, 'Stripe webhook error');
    res.status(400).send('Webhook error');
  }
});

export default router;
