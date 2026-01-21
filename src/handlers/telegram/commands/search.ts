/**
 * MirrorMind Search Command Handler
 * Handles /search command for searching past conversations
 */

import type { Context } from 'telegraf';
import { search, formatSearchResults } from '../../../services/search/index.js';

/**
 * Extended context with database user
 */
interface SearchContext extends Context {
  dbUser?: {
    id: string;
    telegramId: number;
    subscriptionStatus: string;
    trialMessagesRemaining: number;
  };
}

/**
 * Handle the /search command
 * Searches user's past messages and returns formatted results
 *
 * Usage:
 * - /search <keywords> - Search by keywords
 * - /search framework:<name> - Search by framework
 * - /search commitment: - Search commitments
 *
 * @param ctx - Telegraf context with dbUser attached
 */
export async function handleSearch(ctx: SearchContext): Promise<void> {
  const message = ctx.message;
  if (!message || !('text' in message)) return;

  const query = message.text.replace(/^\/search\s*/i, '').trim();

  if (!query) {
    await ctx.reply('Please provide a search query. Example: /search goals');
    return;
  }

  if (!ctx.dbUser) {
    await ctx.reply('Please start a conversation first.');
    return;
  }

  try {
    const results = await search(ctx.dbUser.id, query);
    await ctx.reply(formatSearchResults(results));
  } catch (error) {
    await ctx.reply('Sorry, an error occurred while searching. Please try again.');
  }
}

export default { handleSearch };
