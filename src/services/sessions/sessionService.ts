/**
 * MirrorMind Session Service
 * Handles structured coaching sessions (morning, evening, weekly)
 */

import { processChat } from '../chat/chatService.js';
import { SESSION_CONFIGS, SessionType } from './types.js';
import { supabase } from '../database/client.js';
import { logger } from '../../utils/logger.js';

/**
 * Start a structured coaching session
 * Returns the opening prompt for the session type
 *
 * @param userId - The user's internal ID
 * @param sessionType - Type of session (morning, evening, weekly)
 * @returns Opening prompt for the session
 */
export async function startSession(
  userId: string,
  sessionType: SessionType
): Promise<string> {
  const config = SESSION_CONFIGS[sessionType];

  // Get user profile for personalization (future enhancement)
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  logger.info({ userId, sessionType, hasProfile: !!profile }, 'Starting session');

  // Return opening prompt
  return config.prompts[0];
}

/**
 * Process a message within an active session
 * Uses the chat service with session context
 *
 * @param userId - The user's internal ID
 * @param sessionType - Type of session (morning, evening, weekly)
 * @param userMessage - The user's message
 * @returns AI response text
 */
export async function processSessionMessage(
  userId: string,
  sessionType: SessionType,
  userMessage: string
): Promise<string> {
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  const response = await processChat(userMessage, {
    userId,
    sessionType,
    userProfile: profile
      ? {
          challengeTolerance: profile.challenge_tolerance,
          primaryFocus: profile.primary_focus,
          preferredFrameworks: profile.preferred_frameworks,
        }
      : undefined,
  });

  return response.text;
}

/**
 * Get the greeting/opening prompt for a session type
 *
 * @param sessionType - Type of session (morning, evening, weekly)
 * @returns The opening greeting for the session
 */
export function getSessionGreeting(sessionType: SessionType): string {
  const config = SESSION_CONFIGS[sessionType];
  return config.prompts[0];
}

/**
 * Get all prompts for a session type
 * Useful for guided session flows
 *
 * @param sessionType - Type of session (morning, evening, weekly)
 * @returns Array of session prompts
 */
export function getSessionPrompts(sessionType: SessionType): string[] {
  const config = SESSION_CONFIGS[sessionType];
  return config.prompts;
}

/**
 * Get framework hints for a session type
 * These frameworks are particularly relevant for the session
 *
 * @param sessionType - Type of session (morning, evening, weekly)
 * @returns Array of framework names
 */
export function getSessionFrameworkHints(sessionType: SessionType): string[] {
  const config = SESSION_CONFIGS[sessionType];
  return config.frameworkHints;
}
