/**
 * MirrorMind Telegram Bot Instance
 * Creates and configures the Telegraf bot instance
 */

import { Telegraf } from 'telegraf';
import config from '../../config/index.js';

/**
 * Telegraf bot instance configured with bot token
 */
export const bot = new Telegraf(config.telegram.botToken);

/**
 * Global error handler for the bot
 * Logs errors and prevents crashes from unhandled rejections
 */
bot.catch((err, ctx) => {
  console.error(`[Bot Error] Update ${ctx.update.update_id}:`, err);
});

export default bot;
