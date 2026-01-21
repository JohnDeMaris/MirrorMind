/**
 * MirrorMind Chat Message Handler
 * Handles incoming text messages that aren't commands
 */

import { Context } from 'telegraf';
import { processChat } from '../../services/chat/chatService.js';
import {
  sendLongText,
  startTypingIndicator,
  stopTypingIndicator,
} from '../../services/telegram/sender.js';
import { supabase } from '../../services/database/client.js';
import { logger } from '../../utils/logger.js';
import type { UserProfile } from '../../models/database.types.js';

/**
 * Handle incoming chat messages
 * This is the main entry point for user conversations with MirrorMind
 *
 * @param ctx - Telegraf context with message and user info
 */
export async function handleChatMessage(ctx: Context): Promise<void> {
  const message = ctx.message;

  // Ensure we have a text message and user context
  if (!message || !('text' in message) || !ctx.dbUser) {
    logger.warn('Chat handler called without text message or user context');
    return;
  }

  const userMessage = message.text;
  const userId = ctx.dbUser.id;

  // Start typing indicator to show activity
  const typingInterval = startTypingIndicator(ctx);

  try {
    // Get user profile for personalization
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const { data: profileData, error: profileError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (profileError && profileError.code !== 'PGRST116') {
      // PGRST116 = no rows found, which is okay
      logger.warn({ error: profileError, userId }, 'Failed to fetch user profile');
    }

    // Type the profile data
    const profile = profileData as UserProfile | null;

    // Process the chat message through the AI pipeline
    const response = await processChat(userMessage, {
      userId,
      userProfile: profile
        ? {
            challengeTolerance: profile.challenge_tolerance,
            primaryFocus: profile.primary_focus ?? undefined,
            preferredFrameworks: profile.preferred_frameworks,
          }
        : undefined,
    });

    // Send the AI response back to the user
    // Using markdown for better formatting of AI responses
    await sendLongText(ctx, response.text, true);

    // Log commitments if any were extracted (for future reminder features)
    if (response.extractedCommitments.length > 0) {
      logger.info(
        {
          userId,
          commitments: response.extractedCommitments,
        },
        'Commitments extracted from message'
      );
    }
  } catch (error) {
    logger.error({ error, userId }, 'Failed to process chat message');

    // Send user-friendly error message
    await ctx.reply(
      'I apologize, but I encountered an error processing your message. Please try again in a moment.'
    );
  } finally {
    // Always stop the typing indicator
    stopTypingIndicator(typingInterval);
  }
}
