/**
 * MirrorMind Help Command Handler
 * Handles /help command for displaying available commands
 */

import type { Context } from 'telegraf';

/**
 * Handle the /help command
 * @param ctx - Telegraf context
 */
export async function handleHelp(ctx: Context): Promise<void> {
  const helpText = `
🪞 *MirrorMind Help*

I'm your AI personal development coach. I use proven frameworks from books like Atomic Habits, Think and Grow Rich, and Extreme Ownership to help you think more clearly.

*Available Commands:*
/start - Begin your journey
/help - Show this help message
/search <query> - Search your past conversations
/settings - View and change your preferences
/subscription - Manage your subscription

*How to use me:*
Just send me a message about anything you're working on, struggling with, or thinking about. I'll ask questions to help you gain clarity and suggest relevant frameworks.

*Pro tips:*
• Be specific about your challenges
• I'll remember our conversations
• Morning intentions and evening reviews help most

Questions? Just ask!
  `.trim();

  await ctx.reply(helpText, { parse_mode: 'Markdown' });
}

export default { handleHelp };
