# Specification: Telegram Webhook Handler

## Overview

**Topic of Concern:** Receiving and routing Telegram messages

**Job to Be Done:** When a user sends a message via Telegram, I want the system to receive and route it appropriately, so I can respond to user interactions.

## Context

MirrorMind is delivered as a Telegram bot. This spec covers the webhook endpoint that receives messages from Telegram, validates them, and routes to appropriate handlers (chat, search, settings, onboarding).

## Requirements

### Functional Requirements

1. **[REQ-001]** Telegram webhook endpoint
   - `POST /webhook/telegram` endpoint
   - Validates incoming requests using Telegram's secret token
   - Extracts user ID, message text, and metadata
   - Returns 200 OK quickly to prevent Telegram retries

2. **[REQ-002]** Message routing
   - Route `/search` commands to search handler
   - Route `/settings` commands to settings handler
   - Route `/profile` commands to profile handler
   - Route `/help` commands to help handler
   - Route regular messages to chat handler

3. **[REQ-003]** User identification and creation
   - Extract Telegram user ID from incoming message
   - Check if user exists in database
   - Create new user record if first interaction
   - Attach user context to request for downstream handlers

4. **[REQ-004]** Subscription gate
   - Check user's subscription status on each interaction
   - Allow interactions during active trial or subscription
   - For expired subscriptions, respond with renewal prompt
   - Allow read-only history access for expired subscriptions

5. **[REQ-005]** Send response back to user
   - Function to send text messages via Telegram API
   - Handle long messages (split if > 4096 chars)
   - Support markdown formatting
   - Implement "typing" indicator while processing

6. **[REQ-006]** Error handling
   - Graceful error responses to user
   - Log errors for debugging
   - Don't expose internal errors to users

### Non-Functional Requirements

- **Performance:** Webhook should respond within 500ms to prevent Telegram retries
- **Security:** Validate all incoming requests using secret token

## User Stories

### Story 1: User Sends Message
**As a** MirrorMind user
**I want** to send a message via Telegram
**So that** I can interact with my AI coach

**Acceptance Criteria:**
- Given valid Telegram message, when received, then routed to correct handler
- Given new user, when first message, then user record created automatically
- Given expired subscription, when sending message, then receive renewal prompt

### Story 2: User Uses Command
**As a** user
**I want** to use slash commands
**So that** I can access specific features

**Acceptance Criteria:**
- Given `/search career`, when sent, then search handler receives query
- Given `/settings`, when sent, then settings menu displayed
- Given `/help`, when sent, then help text displayed

## Technical Notes

- Use Telegraf library for Telegram Bot API
- Webhook URL: `https://[domain]/webhook/telegram`
- Set webhook via `bot.telegram.setWebhook(url)`

## Out of Scope

- Telegram group support (individual chats only)
- Media message handling (text only for MVP)
- Inline queries

## Open Questions

- [ ] Rate limiting strategy? (Default: Basic per-user rate limiting)
