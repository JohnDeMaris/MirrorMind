/**
 * System prompt construction for MirrorMind AI coach
 */

import { BASE_PROMPT } from './templates/base.js';
import { ALL_GUIDELINES } from './templates/guidelines.js';

/**
 * User profile information for personalization
 */
export interface UserProfile {
  name?: string;
  timezone?: string;
  primaryGoals?: string[];
  currentChallenges?: string[];
  preferredFrameworks?: string[];
  coachingStyle?: 'supportive' | 'challenging' | 'balanced';
  sessionCount?: number;
}

/**
 * Framework reference for prompt injection
 */
export interface Framework {
  name: string;
  shortDescription: string;
  keyPrinciples: string[];
}

/**
 * Message from conversation history
 */
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

/**
 * Parameters for building the system prompt
 */
export interface BuildSystemPromptParams {
  userProfile?: UserProfile;
  selectedFrameworks?: Framework[];
  recentMessages?: Message[];
}

/**
 * Available frameworks for reference
 */
export const FRAMEWORKS: Record<string, Framework> = {
  atomicHabits: {
    name: 'Atomic Habits',
    shortDescription: 'Small habits compound into remarkable results',
    keyPrinciples: [
      '1% better every day compounds to 37x improvement in a year',
      'Focus on systems, not goals',
      'Habit stacking: attach new habits to existing ones',
      'Make it obvious, attractive, easy, and satisfying',
    ],
  },
  thinkAndGrowRich: {
    name: 'Think and Grow Rich',
    shortDescription: 'Success begins with a definite purpose and burning desire',
    keyPrinciples: [
      'Start with a definite chief aim',
      'Develop a burning desire, not just a wish',
      'Use autosuggestion to program your subconscious',
      'Form a mastermind alliance for collective wisdom',
    ],
  },
  gtd: {
    name: 'Getting Things Done (GTD)',
    shortDescription: 'Capture everything, clarify actions, organize by context',
    keyPrinciples: [
      'Capture all inputs into a trusted system',
      'Clarify: What is it? Is it actionable?',
      'Organize by context, time, and energy required',
      'Review weekly to maintain perspective',
    ],
  },
  extremeOwnership: {
    name: 'Extreme Ownership',
    shortDescription: 'Leaders must own everything in their world',
    keyPrinciples: [
      'Take complete responsibility for outcomes',
      'There are no bad teams, only bad leaders',
      'Prioritize and execute one thing at a time',
      'Detach emotionally to see the bigger picture',
    ],
  },
  giveAndTake: {
    name: 'Give and Take',
    shortDescription: 'Givers create more value and ultimately succeed more',
    keyPrinciples: [
      'Givers, takers, and matchers have different success patterns',
      'Strategic giving creates network effects',
      'Help others without expecting immediate return',
      'Protect against burnout by setting boundaries',
    ],
  },
};

/**
 * Build the user profile section of the prompt
 */
function buildUserProfileSection(profile: UserProfile): string {
  const sections: string[] = [];

  if (profile.name) {
    sections.push(`User's name: ${profile.name}`);
  }

  if (profile.timezone) {
    sections.push(`Timezone: ${profile.timezone}`);
  }

  if (profile.primaryGoals && profile.primaryGoals.length > 0) {
    sections.push(`Primary goals: ${profile.primaryGoals.join(', ')}`);
  }

  if (profile.currentChallenges && profile.currentChallenges.length > 0) {
    sections.push(`Current challenges: ${profile.currentChallenges.join(', ')}`);
  }

  if (profile.coachingStyle) {
    const styleDescriptions = {
      supportive: 'Be more supportive and encouraging',
      challenging: 'Be more direct and push harder',
      balanced: 'Balance support with challenge',
    };
    sections.push(`Coaching style preference: ${styleDescriptions[profile.coachingStyle]}`);
  }

  if (profile.sessionCount !== undefined) {
    if (profile.sessionCount === 0) {
      sections.push('This is a new user - introduce yourself warmly');
    } else {
      sections.push(`Sessions together: ${profile.sessionCount}`);
    }
  }

  if (sections.length === 0) {
    return '';
  }

  return `
USER CONTEXT:
${sections.join('\n')}`;
}

/**
 * Build the frameworks section of the prompt
 */
function buildFrameworksSection(frameworks: Framework[]): string {
  if (frameworks.length === 0) {
    return '';
  }

  // Limit to max 3 frameworks to keep prompt size manageable
  const selectedFrameworks = frameworks.slice(0, 3);

  const frameworkTexts = selectedFrameworks.map((fw) => {
    const principles = fw.keyPrinciples.map((p) => `  - ${p}`).join('\n');
    return `${fw.name}: ${fw.shortDescription}
${principles}`;
  });

  return `
RELEVANT FRAMEWORKS FOR THIS CONVERSATION:
${frameworkTexts.join('\n\n')}`;
}

/**
 * Build the recent conversation section of the prompt
 */
function buildRecentMessagesSection(messages: Message[]): string {
  if (messages.length === 0) {
    return '';
  }

  // Limit to last 10 messages to keep context manageable
  const recentMessages = messages.slice(-10);

  const messageTexts = recentMessages.map((msg) => {
    const role = msg.role === 'user' ? 'User' : 'You';
    // Truncate very long messages to save tokens
    const content = msg.content.length > 500 ? msg.content.substring(0, 497) + '...' : msg.content;
    return `${role}: ${content}`;
  });

  return `
RECENT CONVERSATION:
${messageTexts.join('\n')}`;
}

/**
 * Build the complete system prompt for Claude API
 *
 * @param params - Configuration for prompt construction
 * @returns Complete system prompt string
 */
export function buildSystemPrompt(params: BuildSystemPromptParams = {}): string {
  const { userProfile, selectedFrameworks = [], recentMessages = [] } = params;

  const sections: string[] = [BASE_PROMPT];

  // Add user profile if provided
  if (userProfile) {
    const profileSection = buildUserProfileSection(userProfile);
    if (profileSection) {
      sections.push(profileSection);
    }
  }

  // Add selected frameworks
  if (selectedFrameworks.length > 0) {
    sections.push(buildFrameworksSection(selectedFrameworks));
  }

  // Add recent messages for context
  if (recentMessages.length > 0) {
    sections.push(buildRecentMessagesSection(recentMessages));
  }

  // Always include guidelines at the end
  sections.push(ALL_GUIDELINES);

  return sections.join('\n');
}

/**
 * Get frameworks by keys
 */
export function getFrameworksByKeys(keys: string[]): Framework[] {
  return keys.filter((key) => key in FRAMEWORKS).map((key) => FRAMEWORKS[key]);
}
