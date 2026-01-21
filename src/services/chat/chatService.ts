/**
 * MirrorMind Chat Service
 * Orchestrates the AI conversation flow - THE HEART OF MIRRORMIND
 */

import { messageRepository } from '../database/index.js';
import { selectFrameworks } from '../frameworks/index.js';
import { buildSystemPrompt } from '../../prompts/systemPrompt.js';
import { sendMessage } from '../ai/client.js';
import { extractInsights } from './insightExtractor.js';
import { logger } from '../../utils/logger.js';

/**
 * Context for chat processing
 */
export interface ChatContext {
  userId: string;
  userProfile?: {
    challengeTolerance: number;
    primaryFocus?: string;
    preferredFrameworks?: string[];
  };
  sessionType?: string;
}

/**
 * Response from chat processing
 */
export interface ChatResponse {
  text: string;
  frameworksUsed: string[];
  extractedCommitments: string[];
}

/**
 * Process a chat message through the full AI pipeline
 *
 * Flow:
 * 1. Get recent conversation history for context
 * 2. Select relevant frameworks based on message content
 * 3. Build system prompt with user profile and frameworks
 * 4. Call Claude API with conversation context
 * 5. Extract insights (commitments, topics) from user message
 * 6. Save both user and assistant messages to database
 *
 * @param userMessage - The user's message to process
 * @param context - Chat context including user ID and profile
 * @returns Response with AI text, frameworks used, and extracted commitments
 */
export async function processChat(
  userMessage: string,
  context: ChatContext
): Promise<ChatResponse> {
  const startTime = Date.now();

  try {
    // 1. Get recent conversation history
    const recentMessages = await messageRepository.getRecentMessages(context.userId, 10);
    logger.debug(
      { userId: context.userId, messageCount: recentMessages.length },
      'Retrieved conversation history'
    );

    // 2. Select relevant frameworks based on message content
    const frameworks = await selectFrameworks(
      userMessage,
      context.sessionType,
      context.userProfile?.preferredFrameworks,
      2
    );
    logger.debug(
      { userId: context.userId, frameworks: frameworks.map((f) => f.name) },
      'Selected frameworks'
    );

    // 3. Build system prompt with all context
    // Map our internal user profile to the systemPrompt's UserProfile interface
    const systemPrompt = buildSystemPrompt({
      userProfile: context.userProfile
        ? {
            // Map challengeTolerance to coachingStyle
            coachingStyle:
              context.userProfile.challengeTolerance > 7
                ? 'challenging'
                : context.userProfile.challengeTolerance < 4
                  ? 'supportive'
                  : 'balanced',
            primaryGoals: context.userProfile.primaryFocus
              ? [context.userProfile.primaryFocus]
              : undefined,
            preferredFrameworks: context.userProfile.preferredFrameworks || [],
          }
        : undefined,
      selectedFrameworks: frameworks.map((f) => ({
        name: f.name,
        shortDescription: f.description,
        keyPrinciples: f.principles,
      })),
      recentMessages: recentMessages.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
        timestamp: new Date(m.created_at),
      })),
    });

    // 4. Build conversation history for Claude
    const conversationHistory = recentMessages.map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }));

    // 5. Call Claude API
    logger.debug({ userId: context.userId }, 'Calling Claude API');
    const aiResponse = await sendMessage({
      systemPrompt,
      userMessage,
      conversationHistory,
    });

    // 6. Extract insights from user message
    const insights = extractInsights(userMessage);
    logger.debug(
      {
        userId: context.userId,
        commitments: insights.commitments.length,
        topics: insights.topics.length,
      },
      'Extracted insights'
    );

    // 7. Save user message to database
    await messageRepository.saveMessage({
      userId: context.userId,
      role: 'user',
      content: userMessage,
      tags: insights.topics,
      sessionType: context.sessionType,
    });

    // 8. Save assistant message to database
    await messageRepository.saveMessage({
      userId: context.userId,
      role: 'assistant',
      content: aiResponse,
      frameworkUsed: frameworks[0]?.name,
      sessionType: context.sessionType,
    });

    const duration = Date.now() - startTime;
    logger.info(
      {
        userId: context.userId,
        duration,
        frameworksUsed: frameworks.map((f) => f.name),
        commitmentCount: insights.commitments.length,
      },
      'Chat processed successfully'
    );

    return {
      text: aiResponse,
      frameworksUsed: frameworks.map((f) => f.name),
      extractedCommitments: insights.commitments,
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    logger.error(
      {
        error,
        userId: context.userId,
        duration,
      },
      'Chat processing failed'
    );
    throw error;
  }
}
