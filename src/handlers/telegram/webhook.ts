/**
 * MirrorMind Telegram Webhook Handler
 * Processes incoming Telegram webhook updates
 */

import type { Request, Response } from 'express';
import type { Update } from 'telegraf/types';
import { bot } from '../../services/telegram/bot.js';

/**
 * Handle incoming Telegram webhook updates
 * Processes the update through the Telegraf bot instance
 */
export async function handleWebhook(req: Request, res: Response): Promise<void> {
  try {
    const update = req.body as Update;

    // Log incoming message for debugging
    if ('message' in update && update.message) {
      const message = update.message;
      const chatId = message.chat.id;
      const text = 'text' in message ? message.text : '[non-text message]';
      const userId = message.from?.id;
      const username = message.from?.username || 'unknown';

      console.log(`[Webhook] Message from ${username} (${userId}) in chat ${chatId}: ${text}`);
    }

    // Process update through Telegraf
    await bot.handleUpdate(update);

    res.status(200).send('OK');
  } catch (error) {
    console.error('[Webhook] Error processing update:', error);
    // Return 200 to prevent Telegram from retrying
    res.status(200).send('Error processed');
  }
}

export default { handleWebhook };
