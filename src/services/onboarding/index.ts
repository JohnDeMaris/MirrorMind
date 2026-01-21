/**
 * MirrorMind Onboarding Service
 * Handles new user onboarding flow
 */

export {
  ONBOARDING_STEPS,
  STEP_MESSAGES,
  FOCUS_MAP,
  INTENSITY_MAP,
  type OnboardingStep,
} from './steps.js';

export {
  getOnboardingStep,
  processOnboardingInput,
  startOnboarding,
  needsOnboarding,
  isInOnboarding,
  type OnboardingResult,
} from './onboardingService.js';
