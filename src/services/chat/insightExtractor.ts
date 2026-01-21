/**
 * MirrorMind Insight Extractor
 * Extracts commitments and topics from user messages
 */

/**
 * Insights extracted from a message
 */
export interface ExtractedInsights {
  commitments: string[];
  topics: string[];
}

/**
 * Patterns to identify user commitments
 * These match statements where users express intention to do something
 */
const COMMITMENT_PATTERNS = [
  /I (?:will|commit to|promise to|am going to) ([^.!?]+)/gi,
  /(?:my goal is to|I want to|I plan to) ([^.!?]+)/gi,
  /I(?:'m| am) going to ([^.!?]+)/gi,
  /I need to ([^.!?]+)/gi,
  /I should ([^.!?]+)/gi,
];

/**
 * Keywords indicating discussion topics
 */
const TOPIC_KEYWORDS = [
  'career',
  'health',
  'relationship',
  'habit',
  'goal',
  'procrastination',
  'motivation',
  'anxiety',
  'stress',
  'productivity',
  'focus',
  'discipline',
  'confidence',
  'mindset',
  'growth',
  'learning',
  'exercise',
  'sleep',
  'diet',
  'work',
  'family',
  'money',
  'finance',
] as const;

/**
 * Extract commitments and topics from message content
 * @param content - The message content to analyze
 * @returns Extracted insights including commitments and topics
 */
export function extractInsights(content: string): ExtractedInsights {
  const commitments: string[] = [];
  const topics: string[] = [];

  // Look for commitment patterns
  for (const pattern of COMMITMENT_PATTERNS) {
    // Reset regex state for global patterns
    pattern.lastIndex = 0;
    const matches = content.matchAll(pattern);
    for (const match of matches) {
      if (match[1]) {
        const commitment = match[1].trim();
        // Avoid duplicates and very short matches
        if (commitment.length > 3 && !commitments.includes(commitment)) {
          commitments.push(commitment);
        }
      }
    }
  }

  // Extract topics based on keywords
  const lowerContent = content.toLowerCase();
  for (const keyword of TOPIC_KEYWORDS) {
    if (lowerContent.includes(keyword) && !topics.includes(keyword)) {
      topics.push(keyword);
    }
  }

  return { commitments, topics };
}
