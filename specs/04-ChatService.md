# Specification: Chat Service (AI Engine)

## Overview

**Topic of Concern:** Orchestrating AI-powered conversations

**Job to Be Done:** When a user sends a message, I want to generate a thoughtful AI response using Claude, so I can engage in meaningful Socratic dialogue.

## Context

The Chat Service is the core of MirrorMind. It receives user messages, builds context (recent messages, user profile, relevant frameworks), constructs prompts for Claude API, processes responses, and extracts insights for storage.

## Requirements

### Functional Requirements

1. **[REQ-001]** Build conversation context
   - Load last 10 messages for context
   - Always include full current session
   - Load user profile (challenge tolerance, preferences)
   - Retrieve relevant frameworks based on message content

2. **[REQ-002]** Construct system prompt
   - Base system prompt defining MirrorMind personality
   - Inject user profile section
   - Inject selected frameworks section
   - Inject recent conversation history
   - Include safety guidelines

3. **[REQ-003]** Call Claude API
   - Use Claude 3.5 Sonnet model
   - Send constructed prompt with user message
   - Handle API errors with retry logic (2-3 retries, exponential backoff)
   - Implement timeout (10 seconds)
   - Graceful fallback message on failure

4. **[REQ-004]** Process response
   - Extract any commitments made by user (look for "I will", "I'm going to")
   - Extract topics discussed for tagging
   - Note which frameworks were referenced

5. **[REQ-005]** Store conversation
   - Save user message to database
   - Save assistant response to database
   - Tag with session type, topics, frameworks
   - Store extracted commitments separately

6. **[REQ-006]** Response guidelines enforcement
   - Keep responses conversational (2-4 paragraphs max)
   - Include 1-2 questions per response
   - Adapt challenge intensity based on user profile

### Non-Functional Requirements

- **Performance:** Response time under 5 seconds for 95% of messages
- **Cost:** Estimated $0.002-0.01 per conversation turn

## User Stories

### Story 1: Receive AI Response
**As a** user
**I want** to receive a thoughtful response to my message
**So that** I can engage in meaningful reflection

**Acceptance Criteria:**
- Given user message, when processed, then AI response received within 5 seconds
- Given context of recent messages, when responding, then AI references prior context
- Given user preference for high challenge, when responding, then AI challenges assumptions

### Story 2: API Error Recovery
**As a** system
**I want** to handle Claude API errors gracefully
**So that** users aren't left hanging

**Acceptance Criteria:**
- Given API timeout, when retrying, then retry up to 3 times with backoff
- Given persistent API failure, when all retries fail, then user gets friendly error message
- Given rate limit error, when received, then appropriate backoff applied

## Technical Notes

- Use @anthropic-ai/sdk official SDK
- Model: claude-3-5-sonnet-20241022 or latest
- Max tokens: 1024 for response
- Temperature: 0.7 for balanced creativity

## Out of Scope

- Streaming responses (batch response for MVP)
- Multi-turn conversation in single API call
- Function calling / tool use

## Open Questions

- [ ] Should we cache framework data or load fresh each time?
