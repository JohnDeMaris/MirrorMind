/**
 * MirrorMind Session Scheduler
 * Manages cron jobs for sending session notifications at configured times
 */

import * as cron from 'node-cron';
import {
  sendMorningNotifications,
  sendEveningNotifications,
  sendWeeklyNotifications,
} from '../../jobs/sessionNotifier.js';
import { logger } from '../../utils/logger.js';

let schedulerTask: cron.ScheduledTask | null = null;

/**
 * Start the session scheduler
 * Runs every minute to check for matching notification times
 */
export function startSessionScheduler(): void {
  if (schedulerTask) {
    logger.warn('Session scheduler already running');
    return;
  }

  // Run every minute to check for matching notification times
  schedulerTask = cron.schedule('* * * * *', async () => {
    try {
      await Promise.all([
        sendMorningNotifications(),
        sendEveningNotifications(),
        sendWeeklyNotifications(),
      ]);
    } catch (error) {
      logger.error({ error }, 'Session scheduler error');
    }
  });

  logger.info('Session scheduler started');
}

/**
 * Stop the session scheduler
 * Useful for graceful shutdown
 */
export function stopSessionScheduler(): void {
  if (schedulerTask) {
    schedulerTask.stop();
    schedulerTask = null;
    logger.info('Session scheduler stopped');
  }
}

/**
 * Check if the scheduler is running
 */
export function isSchedulerRunning(): boolean {
  return schedulerTask !== null;
}
