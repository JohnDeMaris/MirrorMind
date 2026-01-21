/**
 * MirrorMind Logger Utility
 * Structured JSON logging with pino
 */

import pino, { type Logger, type LoggerOptions } from 'pino';
import { config } from '../config/index.js';

/**
 * Create logger options based on environment
 */
function createLoggerOptions(): LoggerOptions {
  const baseOptions: LoggerOptions = {
    level: config.logLevel,
    name: 'mirrormind',
  };

  // Pretty print in development, JSON in production
  if (config.env === 'development') {
    return {
      ...baseOptions,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
    };
  }

  // Production: structured JSON logging
  return {
    ...baseOptions,
    formatters: {
      level: (label) => ({ level: label }),
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  };
}

/**
 * Application logger instance
 * - Uses LOG_LEVEL from config (defaults to 'info')
 * - Pretty prints in development
 * - Outputs JSON in production
 */
export const logger: Logger = pino(createLoggerOptions());

export default logger;
