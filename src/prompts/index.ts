/**
 * MirrorMind Prompts
 * AI prompt templates and management
 */

// Main system prompt builder
export {
  buildSystemPrompt,
  getFrameworksByKeys,
  FRAMEWORKS,
  type UserProfile,
  type Framework,
  type Message,
  type BuildSystemPromptParams,
} from './systemPrompt.js';

// Templates
export { BASE_PROMPT } from './templates/base.js';
export {
  RESPONSE_FORMAT_GUIDELINES,
  LANGUAGE_GUIDELINES,
  SAFETY_BOUNDARIES,
  ALL_GUIDELINES,
} from './templates/guidelines.js';
