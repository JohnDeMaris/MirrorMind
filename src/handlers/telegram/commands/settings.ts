/**
 * MirrorMind Settings Command Handler
 * Handles /settings command for user preferences
 */

import type { Context } from 'telegraf';
import { supabase } from '../../../services/database/client.js';
// Import to ensure Context augmentation with dbUser is available
import '../../../middleware/userIdentification.js';

/**
 * User profile shape from database
 */
interface UserProfile {
  challenge_tolerance?: number;
  primary_focus?: string;
  reflection_times?: {
    morning?: string;
    evening?: string;
  };
}

/**
 * Handle the /settings command
 * @param ctx - Telegraf context
 */
export async function handleSettings(ctx: Context): Promise<void> {
  if (!ctx.dbUser) {
    await ctx.reply('Please start a conversation first with /start');
    return;
  }

  // Get user profile
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('challenge_tolerance, primary_focus, reflection_times')
    .eq('user_id', ctx.dbUser.id)
    .single<UserProfile>();

  const challengeLevel = profile?.challenge_tolerance ?? 3;
  const focus = profile?.primary_focus ?? 'Not set';
  const morningTime = profile?.reflection_times?.morning ?? '08:00';
  const eveningTime = profile?.reflection_times?.evening ?? '20:00';

  const settingsText = `
⚙️ *Your Settings*

*Challenge Intensity:* ${challengeLevel}/5
${challengeLevel <= 2 ? '(Gentle coaching)' : challengeLevel >= 4 ? '(Direct challenges)' : '(Balanced approach)'}

*Primary Focus:* ${focus}

*Reflection Times:*
• Morning: ${morningTime}
• Evening: ${eveningTime}

To change settings, use:
• /setchallenge <1-5> - Adjust how directly I challenge you
• /setfocus <career|health|relationships|growth>
• /setmorning <HH:MM> - Morning reflection time
• /setevening <HH:MM> - Evening reflection time
  `.trim();

  await ctx.reply(settingsText, { parse_mode: 'Markdown' });
}

export default { handleSettings };
