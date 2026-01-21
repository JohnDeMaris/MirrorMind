/**
 * MirrorMind Session Notifier
 * Sends scheduled notifications to users for their morning/evening sessions
 */

import { supabase } from '../services/database/client.js';
import { bot } from '../services/telegram/bot.js';
import { getSessionGreeting } from '../services/sessions/sessionService.js';
import { logger } from '../utils/logger.js';

/**
 * Send morning session notifications to users whose configured time matches now
 */
export async function sendMorningNotifications(): Promise<void> {
  const currentHour = new Date().getHours();
  const currentMinute = new Date().getMinutes();
  const timeStr = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;

  // Find users whose morning time matches
  const { data: profiles, error } = await supabase
    .from('user_profiles')
    .select('user_id, users!inner(telegram_id)')
    .filter('reflection_times->>morning', 'eq', timeStr)
    .eq('onboarding_complete', true);

  if (error) {
    logger.error({ error }, 'Failed to query profiles for morning notifications');
    return;
  }

  if (!profiles || profiles.length === 0) return;

  logger.debug({ timeStr, count: profiles.length }, 'Sending morning notifications');

  for (const profile of profiles) {
    try {
      const telegramId = (profile as any).users.telegram_id;
      const greeting = getSessionGreeting('morning');
      await bot.telegram.sendMessage(telegramId, greeting);
      logger.info({ telegramId }, 'Sent morning notification');
    } catch (error) {
      logger.error({ error }, 'Failed to send morning notification');
    }
  }
}

/**
 * Send evening session notifications to users whose configured time matches now
 */
export async function sendEveningNotifications(): Promise<void> {
  const currentHour = new Date().getHours();
  const currentMinute = new Date().getMinutes();
  const timeStr = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;

  const { data: profiles, error } = await supabase
    .from('user_profiles')
    .select('user_id, users!inner(telegram_id)')
    .filter('reflection_times->>evening', 'eq', timeStr)
    .eq('onboarding_complete', true);

  if (error) {
    logger.error({ error }, 'Failed to query profiles for evening notifications');
    return;
  }

  if (!profiles || profiles.length === 0) return;

  logger.debug({ timeStr, count: profiles.length }, 'Sending evening notifications');

  for (const profile of profiles) {
    try {
      const telegramId = (profile as any).users.telegram_id;
      const greeting = getSessionGreeting('evening');
      await bot.telegram.sendMessage(telegramId, greeting);
      logger.info({ telegramId }, 'Sent evening notification');
    } catch (error) {
      logger.error({ error }, 'Failed to send evening notification');
    }
  }
}

/**
 * Send weekly review notifications (typically Sunday evening)
 */
export async function sendWeeklyNotifications(): Promise<void> {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const timeStr = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;

  // Only send weekly notifications on Sundays
  if (dayOfWeek !== 0) return;

  // Check for users with weekly review time matching current time
  const { data: profiles, error } = await supabase
    .from('user_profiles')
    .select('user_id, users!inner(telegram_id)')
    .filter('reflection_times->>weekly', 'eq', timeStr)
    .eq('onboarding_complete', true);

  if (error) {
    logger.error({ error }, 'Failed to query profiles for weekly notifications');
    return;
  }

  if (!profiles || profiles.length === 0) return;

  logger.debug({ timeStr, count: profiles.length }, 'Sending weekly notifications');

  for (const profile of profiles) {
    try {
      const telegramId = (profile as any).users.telegram_id;
      const greeting = getSessionGreeting('weekly');
      await bot.telegram.sendMessage(telegramId, greeting);
      logger.info({ telegramId }, 'Sent weekly notification');
    } catch (error) {
      logger.error({ error }, 'Failed to send weekly notification');
    }
  }
}
