/**
 * MirrorMind Telegram Response Utilities
 * Utility functions for sending responses back to Telegram
 */

import { Context } from 'telegraf';

const MAX_MESSAGE_LENGTH = 4096;

/**
 * Send text message, handling markdown
 * @param ctx - Telegraf context
 * @param text - Message text to send
 * @param useMarkdown - Whether to parse message as Markdown
 */
export async function sendText(ctx: Context, text: string, useMarkdown: boolean = false): Promise<void> {
  await ctx.reply(text, useMarkdown ? { parse_mode: 'Markdown' } : undefined);
}

/**
 * Send long text by splitting into chunks
 * Splits at newlines or spaces to respect max message length
 * @param ctx - Telegraf context
 * @param text - Long message text to send
 * @param useMarkdown - Whether to parse message as Markdown
 */
export async function sendLongText(ctx: Context, text: string, useMarkdown: boolean = false): Promise<void> {
  if (text.length <= MAX_MESSAGE_LENGTH) {
    await sendText(ctx, text, useMarkdown);
    return;
  }

  // Split at newlines or spaces, respecting max length
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > 0) {
    if (remaining.length <= MAX_MESSAGE_LENGTH) {
      chunks.push(remaining);
      break;
    }

    // Find a good break point
    let breakPoint = remaining.lastIndexOf('\n', MAX_MESSAGE_LENGTH);
    if (breakPoint === -1 || breakPoint < MAX_MESSAGE_LENGTH / 2) {
      breakPoint = remaining.lastIndexOf(' ', MAX_MESSAGE_LENGTH);
    }
    if (breakPoint === -1) {
      breakPoint = MAX_MESSAGE_LENGTH;
    }

    chunks.push(remaining.slice(0, breakPoint));
    remaining = remaining.slice(breakPoint).trim();
  }

  for (const chunk of chunks) {
    await sendText(ctx, chunk, useMarkdown);
  }
}

/**
 * Send typing indicator
 * Shows "typing..." status to the user
 * @param ctx - Telegraf context
 */
export async function sendTyping(ctx: Context): Promise<void> {
  await ctx.sendChatAction('typing');
}

/**
 * Send typing indicator periodically while processing
 * Useful for long-running operations to show activity
 * @param ctx - Telegraf context
 * @param intervalMs - Interval in milliseconds between typing indicators (default: 4000)
 * @returns Interval handle to be cleared with stopTypingIndicator
 */
export function startTypingIndicator(ctx: Context, intervalMs: number = 4000): NodeJS.Timeout {
  sendTyping(ctx);
  return setInterval(() => sendTyping(ctx), intervalMs);
}

/**
 * Stop the typing indicator
 * @param interval - Interval handle returned by startTypingIndicator
 */
export function stopTypingIndicator(interval: NodeJS.Timeout): void {
  clearInterval(interval);
}

export { MAX_MESSAGE_LENGTH };
