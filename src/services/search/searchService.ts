/**
 * Search Service for MirrorMind
 * Provides search functionality across user messages and data
 */

import { messageRepository } from '../database/index.js';
import { parseSearchQuery, ParsedQuery } from './queryParser.js';
import type { Message } from '../../models/database.types.js';

export interface SearchResult {
  messages: Message[];
  total: number;
  query: ParsedQuery;
}

/**
 * Search user's messages based on query
 * Supports keyword search, framework filtering, and more
 *
 * @param userId - The database user ID
 * @param query - The search query string
 * @param limit - Maximum number of results (default: 5)
 * @returns Search results with messages and metadata
 */
export async function search(
  userId: string,
  query: string,
  limit: number = 5
): Promise<SearchResult> {
  const parsed = parseSearchQuery(query);

  let messages: Message[] = [];

  switch (parsed.type) {
    case 'keyword':
      // Use full-text search with websearch syntax
      messages = await messageRepository.searchMessages(userId, parsed.terms.join(' & '), limit);
      break;
    case 'framework':
      // Search by framework_used field
      messages = await messageRepository.getBySessionType(userId, parsed.terms[0], limit);
      break;
    default:
      // Fallback to generic search
      messages = await messageRepository.searchMessages(userId, query, limit);
  }

  return {
    messages,
    total: messages.length,
    query: parsed
  };
}

/**
 * Format search results for display in Telegram
 * Creates a readable summary with numbered results
 *
 * @param results - The search results to format
 * @returns Formatted string for Telegram message
 */
export function formatSearchResults(results: SearchResult): string {
  if (results.messages.length === 0) {
    return 'No results found for your search.';
  }

  const lines = results.messages.map((msg, i) => {
    const date = new Date(msg.created_at).toLocaleDateString();
    const preview = msg.content.slice(0, 100) + (msg.content.length > 100 ? '...' : '');
    return `${i + 1}. [${date}] ${preview}`;
  });

  return `Found ${results.total} result(s):\n\n${lines.join('\n\n')}`;
}

export default { search, formatSearchResults };
