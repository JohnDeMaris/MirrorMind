/**
 * MirrorMind Configuration Module
 * Loads and validates environment variables, exports typed configuration
 */

import 'dotenv/config';
import { ZodError } from 'zod';
import { envSchema, type Env } from './env.js';

/**
 * Application configuration interface
 */
export interface Config {
  /** Environment (development, production, test) */
  env: 'development' | 'production' | 'test';
  /** Server port */
  port: number;
  /** Logging level */
  logLevel: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
  /** Telegram configuration */
  telegram: {
    botToken: string;
    webhookSecret: string;
  };
  /** Anthropic API configuration */
  anthropic: {
    apiKey: string;
  };
  /** Supabase configuration */
  supabase: {
    url: string;
    serviceKey: string;
  };
  /** Stripe configuration */
  stripe: {
    secretKey: string;
    webhookSecret: string;
  };
}

/**
 * Format Zod validation errors into a readable message
 */
function formatZodError(error: ZodError): string {
  const issues = error.issues.map((issue) => {
    const path = issue.path.join('.');
    return `  - ${path || 'Environment'}: ${issue.message}`;
  });

  return `Environment validation failed:\n${issues.join('\n')}`;
}

/**
 * Load and validate configuration from environment variables
 * @throws Error with clear message if required variables are missing
 */
function loadConfig(): Config {
  let env: Env;

  try {
    env = envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof ZodError) {
      const message = formatZodError(error);
      throw new Error(message);
    }
    throw error;
  }

  return {
    env: env.NODE_ENV,
    port: env.PORT,
    logLevel: env.LOG_LEVEL,
    telegram: {
      botToken: env.TELEGRAM_BOT_TOKEN,
      webhookSecret: env.TELEGRAM_WEBHOOK_SECRET,
    },
    anthropic: {
      apiKey: env.ANTHROPIC_API_KEY,
    },
    supabase: {
      url: env.SUPABASE_URL,
      serviceKey: env.SUPABASE_SERVICE_KEY,
    },
    stripe: {
      secretKey: env.STRIPE_SECRET_KEY,
      webhookSecret: env.STRIPE_WEBHOOK_SECRET,
    },
  };
}

/**
 * Application configuration singleton
 * Validates environment on first import
 */
export const config: Config = loadConfig();

export default config;
