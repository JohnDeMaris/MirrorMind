/**
 * MirrorMind Telegram Handlers
 * Handles Telegram bot commands and callbacks
 */

export { initializeRoutes } from './router.js';
export { handleWebhook } from './webhook.js';

// Command handlers
export { handleSearch } from './commands/search.js';
export { handleSettings } from './commands/settings.js';
export { handleHelp } from './commands/help.js';

// Stub telegram handlers - to be implemented
export const telegramHandlers = {};

export default telegramHandlers;
