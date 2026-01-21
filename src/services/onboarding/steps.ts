/**
 * MirrorMind Onboarding Steps
 * Defines the onboarding flow states and messages
 */

export const ONBOARDING_STEPS = {
  WELCOME: 0,
  CONSENT: 1,
  FOCUS_AREA: 2,
  CHALLENGE_INTENSITY: 3,
  REFLECTION_TIMES: 4,
  FIRST_REFLECTION: 5,
  COMPLETE: 6,
} as const;

export type OnboardingStep = (typeof ONBOARDING_STEPS)[keyof typeof ONBOARDING_STEPS];

export const STEP_MESSAGES: Record<number, string> = {
  [ONBOARDING_STEPS.WELCOME]: `Welcome to MirrorMind!

I'm your AI personal development coach. I help you think more clearly about your goals, habits, and decisions using proven frameworks from books like Atomic Habits and Think and Grow Rich.

Before we begin, I need to ask a few questions to personalize your experience.

Ready to start? Reply "yes" to continue.`,

  [ONBOARDING_STEPS.CONSENT]: `Great! Just so you know:
- I'll remember our conversations to provide better coaching
- Your data is private and secure
- You can delete your data anytime with /deletedata

Do you consent to continue? Reply "yes" or "no".`,

  [ONBOARDING_STEPS.FOCUS_AREA]: `What area would you like to focus on most?

1. Career & Work
2. Health & Fitness
3. Relationships
4. Personal Growth

Reply with a number (1-4).`,

  [ONBOARDING_STEPS.CHALLENGE_INTENSITY]: `How directly should I challenge your thinking?

1. Very gentle - Mostly supportive
2. Gentle - Supportive with occasional questions
3. Balanced - Mix of support and challenge
4. Direct - Regularly push back on assumptions
5. Very direct - Challenge everything

Reply with a number (1-5).`,

  [ONBOARDING_STEPS.REFLECTION_TIMES]: `When would you like daily reflection reminders?

Default is 8:00 AM and 8:00 PM.

Reply "default" or enter custom times like "7:00 AM, 9:00 PM"`,

  [ONBOARDING_STEPS.FIRST_REFLECTION]: `Perfect! You're all set up.

Let's do a quick first reflection. What's one thing you're working on right now that you'd like to think through?`,
};

export const FOCUS_MAP: Record<string, string> = {
  '1': 'career',
  '2': 'health',
  '3': 'relationships',
  '4': 'growth',
};

export const INTENSITY_MAP: Record<string, number> = {
  '1': 1,
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
};
