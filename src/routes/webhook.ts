/**
 * MirrorMind Webhook Routes
 * Handles Telegram webhook endpoint
 */

import { Router, type Request, type Response, type NextFunction } from 'express';
import config from '../config/index.js';
import { handleWebhook } from '../handlers/telegram/webhook.js';

const router = Router();

/**
 * Middleware to validate Telegram webhook secret token
 * Verifies the X-Telegram-Bot-Api-Secret-Token header
 */
function validateSecretToken(req: Request, res: Response, next: NextFunction): void {
  const secretToken = req.header('X-Telegram-Bot-Api-Secret-Token');

  if (!secretToken || secretToken !== config.telegram.webhookSecret) {
    console.warn('[Webhook] Invalid or missing secret token');
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  next();
}

/**
 * POST /webhook
 * Receives Telegram webhook updates
 * Validates secret token before processing
 */
router.post('/webhook', validateSecretToken, handleWebhook);

export default router;
