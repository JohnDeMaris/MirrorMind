/**
 * MirrorMind Claude API Client
 * Wrapper for Anthropic Claude API with retry logic, error handling, and timeout
 */

import Anthropic from '@anthropic-ai/sdk';
import config from '../../config/index.js';

/**
 * Anthropic client instance configured with API key from environment
 */
const anthropic = new Anthropic({
  apiKey: config.anthropic.apiKey,
});

/**
 * Message parameters for sendMessage function
 */
export interface SendMessageParams {
  /** System prompt to guide Claude's behavior */
  systemPrompt: string;
  /** The user's message to respond to */
  userMessage: string;
  /** Optional conversation history for context */
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

/**
 * Retry configuration
 */
const RETRY_CONFIG = {
  maxAttempts: 3,
  baseDelayMs: 1000, // 1 second
  timeoutMs: 30000, // 30 seconds
} as const;

/**
 * Sleep utility for retry delays
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Calculate exponential backoff delay
 * @param attempt - Current attempt number (1-based)
 * @returns Delay in milliseconds (1s, 2s, 4s for attempts 1, 2, 3)
 */
function getBackoffDelay(attempt: number): number {
  return RETRY_CONFIG.baseDelayMs * Math.pow(2, attempt - 1);
}

/**
 * Wraps a promise with a timeout
 * @param promise - The promise to wrap
 * @param timeoutMs - Timeout duration in milliseconds
 * @returns Promise that rejects if timeout is exceeded
 */
function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error(`Request timed out after ${timeoutMs}ms`));
    }, timeoutMs);

    promise
      .then((result) => {
        clearTimeout(timeoutId);
        resolve(result);
      })
      .catch((error) => {
        clearTimeout(timeoutId);
        reject(error);
      });
  });
}

/**
 * Determines if an error is retryable
 * @param error - The error to check
 * @returns True if the error is retryable
 */
function isRetryableError(error: unknown): boolean {
  if (error instanceof Anthropic.APIError) {
    // Retry on rate limits (429) and server errors (5xx)
    return error.status === 429 || (error.status >= 500 && error.status < 600);
  }
  // Retry on network/timeout errors
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      message.includes('timeout') ||
      message.includes('network') ||
      message.includes('econnreset') ||
      message.includes('econnrefused')
    );
  }
  return false;
}

/**
 * Formats error for clear error messages
 * @param error - The error to format
 * @returns Formatted error message
 */
function formatError(error: unknown): string {
  if (error instanceof Anthropic.APIError) {
    return `Claude API error (${error.status}): ${error.message}`;
  }
  if (error instanceof Error) {
    return `Claude API error: ${error.message}`;
  }
  return 'Claude API error: Unknown error occurred';
}

/**
 * Send a message to Claude and get a response
 * Implements retry logic with exponential backoff and timeout handling
 *
 * @param params - Message parameters including system prompt, user message, and optional history
 * @returns The assistant's response text
 * @throws Error with clear message on failure after all retries
 */
export async function sendMessage(params: SendMessageParams): Promise<string> {
  const { systemPrompt, userMessage, conversationHistory = [] } = params;

  // Build messages array from history + new user message
  const messages: Anthropic.Messages.MessageParam[] = [
    ...conversationHistory.map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    })),
    {
      role: 'user' as const,
      content: userMessage,
    },
  ];

  let lastError: unknown;

  for (let attempt = 1; attempt <= RETRY_CONFIG.maxAttempts; attempt++) {
    try {
      const response = await withTimeout(
        anthropic.messages.create({
          model: 'claude-3-5-sonnet-latest',
          max_tokens: 4096,
          system: systemPrompt,
          messages,
        }),
        RETRY_CONFIG.timeoutMs
      );

      // Extract text content from response
      const textContent = response.content.find(
        (block): block is Anthropic.Messages.TextBlock => block.type === 'text'
      );

      if (!textContent) {
        throw new Error('No text content in Claude response');
      }

      return textContent.text;
    } catch (error) {
      lastError = error;

      // Check if we should retry
      if (attempt < RETRY_CONFIG.maxAttempts && isRetryableError(error)) {
        const delay = getBackoffDelay(attempt);
        await sleep(delay);
        continue;
      }

      // Don't retry - throw immediately
      break;
    }
  }

  // All retries exhausted or non-retryable error
  throw new Error(formatError(lastError));
}

export default { sendMessage };
