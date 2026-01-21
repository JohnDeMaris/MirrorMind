/**
 * MirrorMind Routes
 * API route definitions and registration
 */

import type { Application } from 'express';
import healthRouter from './health.js';
import webhookRouter from './webhook.js';
import stripeWebhookRouter from './stripe-webhook.js';

/**
 * Register all application routes
 */
export function registerRoutes(app: Application): void {
  // Health check endpoint
  app.use(healthRouter);

  // Telegram webhook endpoint
  app.use(webhookRouter);

  // Stripe webhook endpoint
  app.use(stripeWebhookRouter);
}

export default { registerRoutes };
