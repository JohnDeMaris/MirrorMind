/**
 * MirrorMind Framework Selector Service
 * Selects relevant personal development frameworks based on message content
 */

import { supabase } from '../database/client.js';
import type { Framework } from '../../models/database.types.js';

export interface SelectedFramework {
  name: string;
  description: string;
  principles: string[];
  applicationPrompts: string[];
  bookTitle: string;
}

interface FrameworkWithBook extends Framework {
  books: { title: string } | null;
}

interface ScoredFramework {
  framework: FrameworkWithBook;
  score: number;
}

/**
 * Selects relevant frameworks based on message content and context
 * @param messageContent - The user's message to analyze
 * @param sessionType - Optional session type (e.g., 'morning', 'evening')
 * @param userPreferences - Optional array of preferred framework names
 * @param maxFrameworks - Maximum number of frameworks to return (default: 2)
 * @returns Array of selected frameworks with their details
 */
export async function selectFrameworks(
  messageContent: string,
  sessionType?: string,
  userPreferences?: string[],
  maxFrameworks: number = 2
): Promise<SelectedFramework[]> {
  // Get all frameworks with their book info
  const { data: frameworks, error } = await supabase
    .from('frameworks')
    .select(`
      *,
      books (title)
    `);

  if (error || !frameworks) {
    return [];
  }

  // Score each framework based on trigger matches
  const lowerContent = messageContent.toLowerCase();
  const scoredFrameworks: ScoredFramework[] = (frameworks as FrameworkWithBook[]).map(fw => {
    let score = 0;

    // Check trigger word matches
    for (const trigger of fw.triggers || []) {
      if (lowerContent.includes(trigger.toLowerCase())) {
        score += 2;
      }
    }

    // Boost if matches user preferences
    if (userPreferences?.includes(fw.name)) {
      score += 3;
    }

    // Boost certain frameworks for specific session types
    if (sessionType === 'morning' && fw.name.toLowerCase().includes('intention')) {
      score += 2;
    }
    if (sessionType === 'evening' && fw.name.toLowerCase().includes('review')) {
      score += 2;
    }

    return { framework: fw, score };
  });

  // Sort by score and take top N
  const selected = scoredFrameworks
    .filter(sf => sf.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxFrameworks)
    .map(sf => ({
      name: sf.framework.name,
      description: sf.framework.description || '',
      principles: Array.isArray(sf.framework.principles)
        ? sf.framework.principles.map(p => typeof p === 'string' ? p : String(p))
        : [],
      applicationPrompts: sf.framework.application_prompts || [],
      bookTitle: sf.framework.books?.title || 'Unknown'
    }));

  return selected;
}

/**
 * Formats selected frameworks into a prompt-friendly string
 * @param frameworks - Array of selected frameworks
 * @returns Formatted string for inclusion in AI prompts
 */
export function formatFrameworksForPrompt(frameworks: SelectedFramework[]): string {
  if (frameworks.length === 0) {
    return '';
  }

  return frameworks.map(fw => `
**${fw.name}** (from "${fw.bookTitle}")
${fw.description}

Principles:
${fw.principles.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Questions to consider:
${fw.applicationPrompts.map(q => `• ${q}`).join('\n')}
`).join('\n---\n');
}
