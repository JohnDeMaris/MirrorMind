/**
 * MirrorMind Telegram Service
 * Handles Telegram bot interactions and API calls
 */

export { bot } from './bot.js';

// Response utilities
export {
  sendText,
  sendLongText,
  sendTyping,
  startTypingIndicator,
  stopTypingIndicator,
  MAX_MESSAGE_LENGTH,
} from './sender.js';

// Stub telegram service - to be implemented
export const telegramService = {};

export default telegramService;
