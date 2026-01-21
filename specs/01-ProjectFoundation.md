# Specification: Project Foundation

## Overview

**Topic of Concern:** Base project setup and configuration

**Job to Be Done:** When starting development, I want a properly configured TypeScript Node.js project, so I can build the MirrorMind backend with proper tooling.

## Context

This spec covers the foundational setup: package.json, TypeScript configuration, project structure, environment variable handling, and basic server scaffolding. All other features depend on this foundation.

## Requirements

### Functional Requirements

1. **[REQ-001]** Initialize npm project with TypeScript
   - package.json with project metadata
   - TypeScript 5.x configuration with strict mode
   - ESLint and Prettier for code quality
   - Vitest for testing

2. **[REQ-002]** Create source directory structure
   - `src/` directory with subdirectories per AGENTS.md
   - Entry point at `src/index.ts`

3. **[REQ-003]** Environment variable handling
   - `.env.example` file documenting all required variables
   - Type-safe config module loading from environment
   - Validation on startup (fail fast if missing required vars)

4. **[REQ-004]** Basic HTTP server
   - Express or Fastify server setup
   - Health check endpoint (`GET /health`)
   - Graceful shutdown handling

5. **[REQ-005]** Logging infrastructure
   - Structured JSON logging (pino or winston)
   - Log levels configurable via environment
   - Request logging middleware

### Non-Functional Requirements

- **Performance:** Server should start in < 3 seconds
- **Security:** No secrets in code, all from environment

## User Stories

### Story 1: Developer Sets Up Project
**As a** developer
**I want** to clone and run the project
**So that** I can start developing features

**Acceptance Criteria:**
- Given fresh clone, when `npm install && npm run dev`, then server starts
- Given missing env vars, when starting server, then clear error message shows which are missing
- Given server running, when `GET /health`, then returns 200 OK with status info

## Technical Notes

- Use Node.js 20 LTS
- TypeScript strict mode enabled
- Path aliases configured for `@/` imports

## Out of Scope

- Business logic (covered by other specs)
- Database setup (separate spec)
- Telegram integration (separate spec)
- AI integration (separate spec)

## Open Questions

- [ ] Express vs Fastify preference? (Default: Express for ecosystem familiarity)
