/**
 * Query Parser for MirrorMind Search Service
 * Parses user search queries into structured search parameters
 */

export interface ParsedQuery {
  type: 'keyword' | 'commitment' | 'framework' | 'date';
  terms: string[];
  dateRange?: { start?: Date; end?: Date };
}

/**
 * Parse a user's search query into structured parameters
 * Supports special prefixes for targeted searches:
 * - commitment: or commitments - search commitments
 * - framework:<name> - search by framework
 * - Default: keyword search
 *
 * @param query - The raw search query from the user
 * @returns Parsed query with type and search terms
 */
export function parseSearchQuery(query: string): ParsedQuery {
  const lowerQuery = query.toLowerCase().trim();

  // Check for commitment search
  if (lowerQuery.startsWith('commitment:') || lowerQuery.startsWith('commitments')) {
    return { type: 'commitment', terms: [] };
  }

  // Check for framework search
  if (lowerQuery.startsWith('framework:')) {
    const framework = query.slice(10).trim();
    return { type: 'framework', terms: [framework] };
  }

  // Default to keyword search
  return {
    type: 'keyword',
    terms: query.split(/\s+/).filter((t) => t.length > 0)
  };
}

export default { parseSearchQuery };
