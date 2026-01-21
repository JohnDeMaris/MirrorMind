/**
 * MirrorMind Onboarding Service
 * Manages the new user onboarding flow and preference collection
 */

import { supabase } from '../database/client.js';
import { ONBOARDING_STEPS, STEP_MESSAGES, FOCUS_MAP, INTENSITY_MAP } from './steps.js';
import { logger } from '../../utils/logger.js';
import type { PrimaryFocus, ReflectionTimes } from '../../models/database.types.js';

export interface OnboardingResult {
  nextStep: number;
  response: string;
}

/**
 * Get the current onboarding step for a user
 * Returns -1 if user has completed onboarding or doesn't need it
 */
export async function getOnboardingStep(userId: string): Promise<number> {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('onboarding_step, onboarding_complete')
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') {
    logger.error({ error, userId }, 'Failed to get onboarding step');
    throw error;
  }

  // No profile means user hasn't started onboarding
  if (!data) return 0;

  // Onboarding complete
  if (data.onboarding_complete) return -1;

  return data.onboarding_step ?? 0;
}

/**
 * Process user input during onboarding and advance to next step
 */
export async function processOnboardingInput(
  userId: string,
  currentStep: number,
  input: string
): Promise<OnboardingResult> {
  const lowerInput = input.toLowerCase().trim();

  switch (currentStep) {
    case ONBOARDING_STEPS.WELCOME:
      if (lowerInput === 'yes') {
        await updateStep(userId, ONBOARDING_STEPS.CONSENT);
        return {
          nextStep: ONBOARDING_STEPS.CONSENT,
          response: STEP_MESSAGES[ONBOARDING_STEPS.CONSENT],
        };
      }
      return { nextStep: currentStep, response: 'Please reply "yes" to continue.' };

    case ONBOARDING_STEPS.CONSENT:
      if (lowerInput === 'yes') {
        await updateStep(userId, ONBOARDING_STEPS.FOCUS_AREA);
        return {
          nextStep: ONBOARDING_STEPS.FOCUS_AREA,
          response: STEP_MESSAGES[ONBOARDING_STEPS.FOCUS_AREA],
        };
      }
      if (lowerInput === 'no') {
        return {
          nextStep: -1,
          response: 'No problem. You can start over anytime with /start.',
        };
      }
      return { nextStep: currentStep, response: 'Please reply "yes" or "no".' };

    case ONBOARDING_STEPS.FOCUS_AREA:
      const focus = FOCUS_MAP[lowerInput];
      if (focus) {
        await supabase
          .from('user_profiles')
          .update({ primary_focus: focus as PrimaryFocus })
          .eq('user_id', userId);
        await updateStep(userId, ONBOARDING_STEPS.CHALLENGE_INTENSITY);
        return {
          nextStep: ONBOARDING_STEPS.CHALLENGE_INTENSITY,
          response: STEP_MESSAGES[ONBOARDING_STEPS.CHALLENGE_INTENSITY],
        };
      }
      return { nextStep: currentStep, response: 'Please reply with a number 1-4.' };

    case ONBOARDING_STEPS.CHALLENGE_INTENSITY:
      const intensity = INTENSITY_MAP[lowerInput];
      if (intensity) {
        await supabase
          .from('user_profiles')
          .update({ challenge_tolerance: intensity })
          .eq('user_id', userId);
        await updateStep(userId, ONBOARDING_STEPS.REFLECTION_TIMES);
        return {
          nextStep: ONBOARDING_STEPS.REFLECTION_TIMES,
          response: STEP_MESSAGES[ONBOARDING_STEPS.REFLECTION_TIMES],
        };
      }
      return { nextStep: currentStep, response: 'Please reply with a number 1-5.' };

    case ONBOARDING_STEPS.REFLECTION_TIMES:
      // Parse and save reflection times
      const times = parseReflectionTimes(lowerInput);
      await supabase.from('user_profiles').update({ reflection_times: times }).eq('user_id', userId);
      await updateStep(userId, ONBOARDING_STEPS.FIRST_REFLECTION);
      return {
        nextStep: ONBOARDING_STEPS.FIRST_REFLECTION,
        response: STEP_MESSAGES[ONBOARDING_STEPS.FIRST_REFLECTION],
      };

    case ONBOARDING_STEPS.FIRST_REFLECTION:
      // Mark onboarding complete and let chat service handle the message
      await supabase
        .from('user_profiles')
        .update({
          onboarding_complete: true,
          onboarding_step: ONBOARDING_STEPS.COMPLETE,
        })
        .eq('user_id', userId);
      logger.info({ userId }, 'User completed onboarding');
      // Empty response signals to pass through to chat service
      return { nextStep: -1, response: '' };

    default:
      return { nextStep: -1, response: '' };
  }
}

/**
 * Parse reflection times from user input
 * Accepts "default" or custom times like "7:00 AM, 9:00 PM"
 */
function parseReflectionTimes(input: string): ReflectionTimes {
  const defaultTimes: ReflectionTimes = {
    morning: '08:00',
    evening: '20:00',
  };

  if (input === 'default') {
    return defaultTimes;
  }

  // Try to parse custom times (e.g., "7:00 AM, 9:00 PM")
  const timePattern = /(\d{1,2}:\d{2}\s*(?:AM|PM)?)/gi;
  const matches = input.match(timePattern);

  if (matches && matches.length >= 2) {
    return {
      morning: convertTo24Hour(matches[0]),
      evening: convertTo24Hour(matches[1]),
    };
  }

  // Fall back to default if parsing fails
  return defaultTimes;
}

/**
 * Convert 12-hour time format to 24-hour format
 */
function convertTo24Hour(time: string): string {
  const trimmed = time.trim().toUpperCase();
  const isPM = trimmed.includes('PM');
  const isAM = trimmed.includes('AM');
  const timeOnly = trimmed.replace(/\s*(AM|PM)/i, '');
  const [hours, minutes] = timeOnly.split(':').map(Number);

  let hour24 = hours;
  if (isPM && hours !== 12) {
    hour24 = hours + 12;
  } else if (isAM && hours === 12) {
    hour24 = 0;
  }

  return `${hour24.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

/**
 * Update the onboarding step for a user
 */
async function updateStep(userId: string, step: number): Promise<void> {
  const { error } = await supabase
    .from('user_profiles')
    .update({ onboarding_step: step })
    .eq('user_id', userId);

  if (error) {
    logger.error({ error, userId, step }, 'Failed to update onboarding step');
    throw error;
  }
}

/**
 * Start or restart onboarding for a user
 * Creates user profile if it doesn't exist
 */
export async function startOnboarding(userId: string): Promise<string> {
  // Check if user profile exists
  const { data: existing, error: fetchError } = await supabase
    .from('user_profiles')
    .select('id')
    .eq('user_id', userId)
    .single();

  if (fetchError && fetchError.code !== 'PGRST116') {
    logger.error({ error: fetchError, userId }, 'Failed to check existing profile');
    throw fetchError;
  }

  if (!existing) {
    // Create new profile
    const { error: insertError } = await supabase.from('user_profiles').insert({
      user_id: userId,
      onboarding_step: ONBOARDING_STEPS.WELCOME,
      onboarding_complete: false,
    });

    if (insertError) {
      logger.error({ error: insertError, userId }, 'Failed to create user profile');
      throw insertError;
    }

    logger.info({ userId }, 'Created new user profile for onboarding');
  } else {
    // Reset existing profile for re-onboarding
    const { error: updateError } = await supabase
      .from('user_profiles')
      .update({
        onboarding_step: ONBOARDING_STEPS.WELCOME,
        onboarding_complete: false,
      })
      .eq('user_id', userId);

    if (updateError) {
      logger.error({ error: updateError, userId }, 'Failed to reset onboarding');
      throw updateError;
    }

    logger.info({ userId }, 'Reset onboarding for existing user');
  }

  return STEP_MESSAGES[ONBOARDING_STEPS.WELCOME];
}

/**
 * Check if a user needs onboarding
 */
export async function needsOnboarding(userId: string): Promise<boolean> {
  const step = await getOnboardingStep(userId);
  return step >= 0;
}

/**
 * Check if a user is currently in onboarding (not complete, not at step 0)
 */
export async function isInOnboarding(userId: string): Promise<boolean> {
  const step = await getOnboardingStep(userId);
  return step >= 0;
}
