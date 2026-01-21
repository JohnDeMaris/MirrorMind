/**
 * MirrorMind Telegram Message Router
 * Routes incoming Telegram messages to appropriate handlers
 */

import { bot } from '../../services/telegram/bot.js';
import { logger } from '../../utils/index.js';
import { handleHelp } from './commands/help.js';
import { handleSearch } from './commands/search.js';
import { handleSettings } from './commands/settings.js';
import { handleChatMessage } from './chat.js';
import {
  startOnboarding,
  getOnboardingStep,
  processOnboardingInput,
} from '../../services/onboarding/index.js';

/**
 * Initialize all Telegram routes and handlers
 * Sets up command handlers and message listeners
 */
export function initializeRoutes(): void {
  logger.info('Initializing Telegram routes');

  // Command handlers
  bot.command('start', async (ctx) => {
    logger.info({ userId: ctx.from?.id, username: ctx.from?.username }, 'start command');

    if (!ctx.dbUser) {
      logger.warn('Start command called without user context');
      return;
    }

    try {
      const welcomeMessage = await startOnboarding(ctx.dbUser.id);
      await ctx.reply(welcomeMessage);
    } catch (error) {
      logger.error({ error, userId: ctx.dbUser.id }, 'Failed to start onboarding');
      await ctx.reply('Welcome to MirrorMind! Something went wrong, please try again.');
    }
  });

  bot.command('help', async (ctx) => {
    logger.info({ userId: ctx.from?.id, username: ctx.from?.username }, 'help command');
    await handleHelp(ctx);
  });

  bot.command('search', async (ctx) => {
    logger.info({ userId: ctx.from?.id, username: ctx.from?.username }, 'search command');
    await handleSearch(ctx);
  });

  bot.command('settings', async (ctx) => {
    logger.info({ userId: ctx.from?.id, username: ctx.from?.username }, 'settings command');
    await handleSettings(ctx);
  });

  // Text message handler for regular chat messages
  // This is THE HEART of MirrorMind - where AI conversations happen
  bot.on('text', async (ctx) => {
    // Skip if message is a command (already handled above)
    if (ctx.message.text.startsWith('/')) {
      return;
    }

    logger.info(
      { userId: ctx.from?.id, username: ctx.from?.username, chatId: ctx.chat.id },
      'Chat message received'
    );

    // Check if user is in onboarding flow
    if (ctx.dbUser) {
      try {
        const onboardingStep = await getOnboardingStep(ctx.dbUser.id);

        if (onboardingStep >= 0) {
          // User is in onboarding - process through onboarding service
          const result = await processOnboardingInput(
            ctx.dbUser.id,
            onboardingStep,
            ctx.message.text
          );

          if (result.response) {
            // Send onboarding response
            await ctx.reply(result.response);
            return;
          }

          // Empty response means pass through to chat service (first reflection)
          // Fall through to handleChatMessage
        }
      } catch (error) {
        logger.error({ error, userId: ctx.dbUser.id }, 'Failed to process onboarding');
        // Fall through to regular chat on error
      }
    }

    // Process the message through the AI chat service
    await handleChatMessage(ctx);
  });

  logger.info('Telegram routes initialized');
}

export default { initializeRoutes };
