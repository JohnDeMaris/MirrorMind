/**
 * MirrorMind - AI Personal Development Coach
 * Entry point for the Telegram bot application
 */

import { config } from './config/index.js';
import { app } from './server.js';
import { logger } from './utils/index.js';
import { initializeRoutes } from './handlers/telegram/index.js';

// Initialize Telegram bot routes
initializeRoutes();

const server = app.listen(config.port, () => {
  logger.info({ port: config.port, env: config.env }, 'MirrorMind server started');
});

/**
 * Graceful shutdown handler
 */
function shutdown(signal: string): void {
  logger.info({ signal }, 'Shutdown signal received, closing gracefully');

  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });

  // Force exit after 10 seconds if graceful shutdown fails
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
}

// Handle termination signals
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
