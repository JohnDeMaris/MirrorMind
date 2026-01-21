/**
 * MirrorMind Session Types
 * Defines session configurations for morning, evening, and weekly sessions
 */

export type SessionType = 'morning' | 'evening' | 'weekly';

export interface SessionConfig {
  type: SessionType;
  prompts: string[];
  frameworkHints: string[];
}

export const SESSION_CONFIGS: Record<SessionType, SessionConfig> = {
  morning: {
    type: 'morning',
    prompts: [
      "Good morning! Let's set your intention for today.",
      "What's the ONE thing that would make today successful?",
      "What might get in the way, and how will you handle it?"
    ],
    frameworkHints: ['Definite Chief Aim', 'Prioritize and Execute']
  },
  evening: {
    type: 'evening',
    prompts: [
      "Time for your evening reflection.",
      "What went well today? What did you learn?",
      "What would you do differently tomorrow?"
    ],
    frameworkHints: ['Weekly Review', 'Extreme Ownership']
  },
  weekly: {
    type: 'weekly',
    prompts: [
      "Weekly review time! Let's look at the bigger picture.",
      "What were your wins this week?",
      "What commitments did you keep? Which ones slipped?",
      "What's your focus for next week?"
    ],
    frameworkHints: ['Weekly Review', 'Habit Loop']
  }
};
