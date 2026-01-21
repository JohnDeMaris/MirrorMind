/**
 * MirrorMind Sessions Service
 * Handles structured coaching session management
 */

// Types
export type { SessionType, SessionConfig } from './types.js';
export { SESSION_CONFIGS } from './types.js';

// Session Service
export {
  startSession,
  processSessionMessage,
  getSessionGreeting,
  getSessionPrompts,
  getSessionFrameworkHints,
} from './sessionService.js';

// Scheduler
export {
  startSessionScheduler,
  stopSessionScheduler,
  isSchedulerRunning,
} from './scheduler.js';
