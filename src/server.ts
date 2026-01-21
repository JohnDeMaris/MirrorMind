/**
 * MirrorMind Express Server Configuration
 * Sets up Express app with middleware
 */

import express, { type Application } from 'express';
import { registerRoutes } from './routes/index.js';
import { requestLogger } from './middleware/index.js';
import { logger } from './utils/index.js';

/**
 * Create and configure Express application
 */
function createApp(): Application {
  const app = express();

  // Request logging middleware (first for accurate timing)
  app.use(requestLogger);

  // Body parser middleware
  app.use(express.json());

  // Register all routes
  registerRoutes(app);

  logger.debug('Express application configured');

  return app;
}

export const app = createApp();

export default app;
