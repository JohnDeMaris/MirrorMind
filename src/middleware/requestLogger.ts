/**
 * MirrorMind Request Logger Middleware
 * Logs HTTP requests with method, url, status code, and response time
 */

import { pinoHttp } from 'pino-http';
import type { IncomingMessage, ServerResponse } from 'http';
import { logger } from '../utils/logger.js';

/**
 * HTTP request logging middleware
 * Logs: method, url, status code, response time
 */
export const requestLogger = pinoHttp({
  logger,
  // Customize the log message to include response time
  customSuccessMessage: (
    req: IncomingMessage,
    res: ServerResponse,
    responseTime: number
  ): string => {
    return `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`;
  },
  customErrorMessage: (
    req: IncomingMessage,
    res: ServerResponse,
    error: Error
  ): string => {
    return `${req.method} ${req.url} ${res.statusCode} - ${error.message}`;
  },
  // Customize what gets logged
  customProps: (req: IncomingMessage) => ({
    userAgent: req.headers['user-agent'],
  }),
  // Don't log health check endpoints to reduce noise
  autoLogging: {
    ignore: (req: IncomingMessage): boolean => req.url === '/health',
  },
});

export default requestLogger;
