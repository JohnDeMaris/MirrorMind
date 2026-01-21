# Implementation Plan

Generated from specifications in `specs/`. Updated by planning and build phases.

## Summary

**Specs processed:** 01-ProjectFoundation, 02-DatabaseSetup, 03-TelegramWebhook, 04-ChatService, 05-SearchService, 06-StructuredSessions, 07-FirstPrinciplesChallenging, 08-UserOnboarding, 09-SubscriptionManagement, 10-BookIntegrationSystem, 11-AISystemPrompt
**Total tasks:** 25
**Completed:** 25
**In Progress:** 0
**Pending:** 0

---

## Tasks

### Legend
- `[ ]` PENDING - Not started
- `[~]` IN_PROGRESS - Currently being worked on
- `[x]` COMPLETED - Done and validated

### Priority Order

Tasks are ordered by dependency and importance. Work top-to-bottom.

---

### [T-001] Initialize npm project with TypeScript

**Status:** [x] COMPLETED
**Spec:** `specs/01-ProjectFoundation.md`
**Size:** S
**Depends on:** None

**Description:**
Create package.json with project metadata, TypeScript configuration with strict mode, ESLint and Prettier for code quality. This is the foundation all other code depends on.

**Files:**
- `package.json` - Project configuration
- `tsconfig.json` - TypeScript config
- `.eslintrc.js` - ESLint config
- `.prettierrc` - Prettier config
- `.gitignore` - Git ignore patterns

**Acceptance Criteria:**
- [ ] `npm install` completes without errors
- [ ] `npm run build` compiles TypeScript
- [ ] `npm run lint` runs without errors on empty project

**Notes:**
Node.js 20+, TypeScript 5.x, strict mode enabled

---

### [T-002] Create source directory structure

**Status:** [x] COMPLETED
**Spec:** `specs/01-ProjectFoundation.md`
**Size:** S
**Depends on:** T-001

**Description:**
Create the directory structure as defined in AGENTS.md: src/, with subdirectories for config, services, handlers, models, utils, prompts.

**Files:**
- `src/index.ts` - Entry point (stub)
- `src/config/index.ts` - Config module (stub)
- `src/services/` - Service directories
- `src/handlers/` - Handler directory
- `src/models/` - Model types
- `src/utils/` - Utilities
- `src/prompts/` - AI prompts

**Acceptance Criteria:**
- [ ] All directories exist
- [ ] Entry point compiles
- [ ] Directory structure matches AGENTS.md

**Notes:**
Just create structure and stubs, actual implementation in later tasks

---

### [T-003] Environment variable handling

**Status:** [x] COMPLETED
**Spec:** `specs/01-ProjectFoundation.md`
**Size:** S
**Depends on:** T-002

**Description:**
Create type-safe config module that loads from environment variables and validates required vars on startup. Fail fast if missing required configuration.

**Files:**
- `.env.example` - Document all required vars
- `src/config/index.ts` - Config loading with validation
- `src/config/env.ts` - Zod schema for env validation

**Acceptance Criteria:**
- [ ] Config exports typed configuration object
- [ ] Missing required vars throws clear error on startup
- [ ] .env.example documents all variables

**Notes:**
Use Zod for runtime validation

---

### [T-004] Basic HTTP server with health check

**Status:** [x] COMPLETED
**Spec:** `specs/01-ProjectFoundation.md`
**Size:** S
**Depends on:** T-003

**Description:**
Set up Express server with health check endpoint and graceful shutdown. This provides the HTTP foundation for webhook handling.

**Files:**
- `src/index.ts` - Server setup and startup
- `src/server.ts` - Express app configuration
- `src/routes/health.ts` - Health check route

**Acceptance Criteria:**
- [ ] `npm run dev` starts server
- [ ] `GET /health` returns 200 OK with status info
- [ ] SIGTERM triggers graceful shutdown

**Notes:**
Use Express for ecosystem familiarity

---

### [T-005] Logging infrastructure

**Status:** [x] COMPLETED
**Spec:** `specs/01-ProjectFoundation.md`
**Size:** S
**Depends on:** T-004

**Description:**
Set up structured JSON logging with pino. Configurable log levels via environment. Request logging middleware for HTTP requests.

**Files:**
- `src/utils/logger.ts` - Logger setup
- `src/middleware/requestLogger.ts` - Request logging middleware

**Acceptance Criteria:**
- [ ] Logs are structured JSON
- [ ] LOG_LEVEL env var controls verbosity
- [ ] HTTP requests are logged with timing

**Notes:**
Use pino for performance

---

### [T-006] Supabase client setup

**Status:** [x] COMPLETED
**Spec:** `specs/02-DatabaseSetup.md`
**Size:** S
**Depends on:** T-003

**Description:**
Configure Supabase JS client with credentials from environment. Create health check function for database connectivity.

**Files:**
- `src/services/database/client.ts` - Supabase client
- `src/services/database/index.ts` - Database service exports

**Acceptance Criteria:**
- [ ] Supabase client connects successfully
- [ ] Health check verifies database connectivity
- [ ] Client properly typed

**Notes:**
Use @supabase/supabase-js

---

### [T-007] Database schema - Users and Messages

**Status:** [x] COMPLETED
**Spec:** `specs/02-DatabaseSetup.md`
**Size:** M
**Depends on:** T-006

**Description:**
Create SQL migration for users and messages tables. Include full-text search index on messages. Generate TypeScript types from schema.

**Files:**
- `supabase/migrations/001_initial_schema.sql` - Schema SQL
- `src/models/database.types.ts` - TypeScript types

**Acceptance Criteria:**
- [ ] Users table with all PRD fields
- [ ] Messages table with full-text search index
- [ ] Types exported and usable in code

**Notes:**
Run migration via Supabase dashboard or CLI

---

### [T-008] Database schema - Commitments and Profiles

**Status:** [x] COMPLETED
**Spec:** `specs/02-DatabaseSetup.md`
**Size:** S
**Depends on:** T-007

**Description:**
Create SQL migration for commitments and user_profiles tables. These support tracking user commitments and personalization.

**Files:**
- `supabase/migrations/002_commitments_profiles.sql` - Schema SQL
- `src/models/database.types.ts` - Add new types

**Acceptance Criteria:**
- [ ] Commitments table created
- [ ] User profiles table created
- [ ] Foreign keys properly set up

**Notes:**
user_profiles has 1:1 relationship with users

---

### [T-009] Database schema - Books and Frameworks

**Status:** [x] COMPLETED
**Spec:** `specs/02-DatabaseSetup.md`
**Size:** S
**Depends on:** T-007

**Description:**
Create SQL migration for books and frameworks tables. These store the self-help book content that powers framework selection.

**Files:**
- `supabase/migrations/003_books_frameworks.sql` - Schema SQL
- `src/models/database.types.ts` - Add new types

**Acceptance Criteria:**
- [ ] Books table created
- [ ] Frameworks table created with JSONB fields
- [ ] Types exported

**Notes:**
Frameworks have triggers array and principles JSONB

---

### [T-010] User repository

**Status:** [x] COMPLETED
**Spec:** `specs/02-DatabaseSetup.md`
**Size:** M
**Depends on:** T-007

**Description:**
Create repository module for user CRUD operations: create, get by telegram ID, update settings, update subscription status.

**Files:**
- `src/services/database/repositories/userRepository.ts` - User data access

**Acceptance Criteria:**
- [ ] Create user from telegram ID
- [ ] Get user by telegram ID
- [ ] Update user settings
- [ ] Update subscription status

**Notes:**
Repository pattern for clean data access

---

### [T-011] Message repository

**Status:** [x] COMPLETED
**Spec:** `specs/02-DatabaseSetup.md`
**Size:** M
**Depends on:** T-007

**Description:**
Create repository module for message operations: save message, get recent messages for user, full-text search.

**Files:**
- `src/services/database/repositories/messageRepository.ts` - Message data access

**Acceptance Criteria:**
- [ ] Save message with tags
- [ ] Get last N messages for user
- [ ] Full-text search across user's messages

**Notes:**
Use PostgreSQL's to_tsvector and plainto_tsquery

---

### [T-012] Telegram bot setup

**Status:** [x] COMPLETED
**Spec:** `specs/03-TelegramWebhook.md`
**Size:** M
**Depends on:** T-004

**Description:**
Set up Telegraf bot instance, configure webhook endpoint, handle incoming messages and route to appropriate handlers.

**Files:**
- `src/services/telegram/bot.ts` - Telegraf bot instance
- `src/handlers/telegram/webhook.ts` - Webhook handler
- `src/routes/webhook.ts` - Webhook route

**Acceptance Criteria:**
- [ ] Bot instance created with token
- [ ] Webhook endpoint receives messages
- [ ] Messages extracted and logged

**Notes:**
Use Telegraf library. Secret token validation.

---

### [T-013] Telegram message routing

**Status:** [x] COMPLETED
**Spec:** `specs/03-TelegramWebhook.md`
**Size:** M
**Depends on:** T-012

**Description:**
Route incoming Telegram messages to appropriate handlers based on content: commands (/search, /settings, /help) vs regular chat messages.

**Files:**
- `src/handlers/telegram/router.ts` - Message routing logic
- `src/handlers/telegram/commands/` - Command handlers directory

**Acceptance Criteria:**
- [ ] /search routes to search handler
- [ ] /settings routes to settings handler
- [ ] /help routes to help handler
- [ ] Regular messages route to chat handler

**Notes:**
Use Telegraf's built-in command handling

---

### [T-014] User identification middleware

**Status:** [x] COMPLETED
**Spec:** `specs/03-TelegramWebhook.md`
**Size:** M
**Depends on:** T-010, T-012

**Description:**
Middleware that extracts Telegram user ID, looks up or creates user record, checks subscription status, and attaches user context to request.

**Files:**
- `src/middleware/userIdentification.ts` - User lookup/creation middleware
- `src/middleware/subscriptionGate.ts` - Subscription check middleware

**Acceptance Criteria:**
- [ ] New users created automatically on first message
- [ ] Existing users looked up by telegram_id
- [ ] User context attached for downstream handlers
- [ ] Expired subscriptions get renewal prompt

**Notes:**
Creates user_profiles record alongside user

---

### [T-015] Telegram response utilities

**Status:** [x] COMPLETED
**Spec:** `specs/03-TelegramWebhook.md`
**Size:** S
**Depends on:** T-012

**Description:**
Utility functions for sending responses back to Telegram: send text, send long text (split), send typing indicator, markdown formatting.

**Files:**
- `src/services/telegram/sender.ts` - Message sending utilities

**Acceptance Criteria:**
- [ ] Send text message to user
- [ ] Split long messages (>4096 chars)
- [ ] Send typing indicator
- [ ] Support markdown formatting

**Notes:**
Telegram has 4096 char limit per message

---

### [T-016] AI system prompt module

**Status:** [x] COMPLETED
**Spec:** `specs/11-AISystemPrompt.md`
**Size:** M
**Depends on:** T-002

**Description:**
Create module that constructs the system prompt for Claude API. Include base prompt, user profile section, frameworks section, conversation history, guidelines.

**Files:**
- `src/prompts/systemPrompt.ts` - Prompt construction
- `src/prompts/templates/base.ts` - Base prompt template
- `src/prompts/templates/guidelines.ts` - Response guidelines

**Acceptance Criteria:**
- [ ] Constructs complete system prompt
- [ ] Injects user profile correctly
- [ ] Injects selected frameworks
- [ ] Includes recent conversation
- [ ] Stays under 3000 tokens typically

**Notes:**
Use template literals for sections

---

### [T-017] Book and framework seed data

**Status:** [x] COMPLETED
**Spec:** `specs/10-BookIntegrationSystem.md`
**Size:** M
**Depends on:** T-009

**Description:**
Create seed script that populates books and frameworks tables with MVP content: 5 books, ~15 frameworks with triggers, principles, and application prompts.

**Files:**
- `supabase/seed/books.sql` - Book seed data
- `supabase/seed/frameworks.sql` - Framework seed data
- `scripts/seed.ts` - Seed script

**Acceptance Criteria:**
- [ ] All 5 books seeded with summaries
- [ ] All frameworks seeded with complete data
- [ ] Triggers populated for keyword matching

**Notes:**
Data comes from PRD section 9

---

### [T-018] Framework selection service

**Status:** [x] COMPLETED
**Spec:** `specs/10-BookIntegrationSystem.md`
**Size:** M
**Depends on:** T-017

**Description:**
Create service that selects relevant frameworks based on message content, session type, and user preferences. Uses keyword matching against triggers.

**Files:**
- `src/services/frameworks/selector.ts` - Framework selection logic
- `src/services/frameworks/index.ts` - Service exports

**Acceptance Criteria:**
- [ ] Selects frameworks based on keyword triggers
- [ ] Considers session type in selection
- [ ] Limits to 2-3 frameworks per response
- [ ] Returns formatted framework data for prompt

**Notes:**
Simple keyword matching for MVP, can enhance later

---

### [T-019] Claude API integration

**Status:** [x] COMPLETED
**Spec:** `specs/04-ChatService.md`
**Size:** M
**Depends on:** T-003

**Description:**
Create Claude API client wrapper with retry logic, error handling, and timeout. Uses Anthropic SDK.

**Files:**
- `src/services/ai/client.ts` - Claude client wrapper
- `src/services/ai/index.ts` - Service exports

**Acceptance Criteria:**
- [ ] Claude API calls work with SDK
- [ ] Retry logic (3 attempts, exponential backoff)
- [ ] Timeout handling (10 seconds)
- [ ] Graceful error handling

**Notes:**
Use @anthropic-ai/sdk, model claude-3-5-sonnet

---

### [T-020] Chat service orchestration

**Status:** [x] COMPLETED
**Spec:** `specs/04-ChatService.md`
**Size:** L
**Depends on:** T-011, T-016, T-018, T-019

**Description:**
Main chat service that orchestrates: load context, select frameworks, construct prompt, call Claude, extract insights, store messages. This is the core AI engine.

**Files:**
- `src/services/chat/chatService.ts` - Chat orchestration
- `src/services/chat/insightExtractor.ts` - Extract commitments/topics
- `src/services/chat/index.ts` - Service exports

**Acceptance Criteria:**
- [ ] Builds context from recent messages
- [ ] Selects relevant frameworks
- [ ] Constructs complete prompt
- [ ] Calls Claude and returns response
- [ ] Stores messages and extracts commitments
- [ ] Response time <5 seconds

**Notes:**
This is the heart of MirrorMind

---

### [T-021] Search service

**Status:** [x] COMPLETED
**Spec:** `specs/05-SearchService.md`
**Size:** M
**Depends on:** T-011

**Description:**
Create search service: parse query, execute full-text search, format results. Support keyword, date range, commitment, and framework searches.

**Files:**
- `src/services/search/searchService.ts` - Search logic
- `src/services/search/queryParser.ts` - Query parsing
- `src/handlers/telegram/commands/search.ts` - /search command handler

**Acceptance Criteria:**
- [ ] Keyword search returns relevant messages
- [ ] Commitment search shows commitments
- [ ] Framework search filters by framework
- [ ] Results paginated (5 at a time)
- [ ] Response time <3 seconds

**Notes:**
Use PostgreSQL full-text search

---

### [T-022] Stripe subscription service

**Status:** [x] COMPLETED
**Spec:** `specs/09-SubscriptionManagement.md`
**Size:** L
**Depends on:** T-010

**Description:**
Create Stripe integration: create checkout session, handle webhooks, update subscription status. Support trial, monthly, and annual plans.

**Files:**
- `src/services/subscription/stripeService.ts` - Stripe operations
- `src/routes/stripe-webhook.ts` - Webhook handler
- `src/handlers/telegram/commands/subscription.ts` - /subscription command

**Acceptance Criteria:**
- [ ] Create Stripe checkout session
- [ ] Handle subscription webhooks
- [ ] Update user subscription status
- [ ] Trial countdown and reminders
- [ ] /subscription shows status

**Notes:**
Use Stripe Checkout, not custom forms

---

### [T-023] User onboarding flow

**Status:** [x] COMPLETED
**Spec:** `specs/08-UserOnboarding.md`
**Size:** L
**Depends on:** T-014, T-020

**Description:**
Create onboarding flow: welcome, consent, focus area, challenge intensity, reflection times, first reflection. Track progress and allow resumption.

**Files:**
- `src/services/onboarding/onboardingService.ts` - Flow logic
- `src/services/onboarding/steps/` - Individual step handlers

**Acceptance Criteria:**
- [ ] New users enter onboarding automatically
- [ ] Progress tracked, can pause/resume
- [ ] Preferences saved to user profile
- [ ] First reflection conducted
- [ ] Onboarding marked complete

**Notes:**
State machine pattern for flow management

---

### [T-024] Structured session service

**Status:** [x] COMPLETED
**Spec:** `specs/06-StructuredSessions.md`
**Size:** L
**Depends on:** T-020, T-018

**Description:**
Create structured session handling: morning intention, evening review, weekly review. Include scheduling, notifications, and session flow management.

**Files:**
- `src/services/sessions/sessionService.ts` - Session orchestration
- `src/services/sessions/types/` - Session type definitions
- `src/services/sessions/scheduler.ts` - Session scheduling
- `src/jobs/sessionNotifier.ts` - Cron job for notifications

**Acceptance Criteria:**
- [ ] Morning intention session works
- [ ] Evening review session works
- [ ] Weekly review session works
- [ ] Sessions can be paused/resumed
- [ ] Notifications sent at configured times

**Notes:**
Use node-cron for scheduling

---

### [T-025] Help and settings commands

**Status:** [x] COMPLETED
**Spec:** `specs/03-TelegramWebhook.md`
**Size:** S
**Depends on:** T-013

**Description:**
Implement /help and /settings command handlers. Help shows available commands and usage. Settings allows changing preferences.

**Files:**
- `src/handlers/telegram/commands/help.ts` - Help command
- `src/handlers/telegram/commands/settings.ts` - Settings command

**Acceptance Criteria:**
- [ ] /help shows available commands
- [ ] /settings shows current settings
- [ ] Can change reflection times
- [ ] Can change challenge intensity

**Notes:**
Keep settings simple for MVP

---

## Completed Tasks

<!-- Move completed tasks here to keep the active list clean -->

---

## Blocked Tasks

<!-- Tasks that cannot proceed due to external factors -->

---

## Discovered Work

<!-- Tasks discovered during implementation that weren't in original specs -->
