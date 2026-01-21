# Project Operational Guidelines

This file contains project-specific operational knowledge. Update as you discover workflows.

## Project Info

- **Name:** MirrorMind
- **Language:** TypeScript
- **Framework:** Node.js (Express/Fastify)
- **Description:** AI-powered personal development coach delivered as a Telegram bot

## Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Runtime | Node.js 20+ | Backend runtime |
| Language | TypeScript | Type safety |
| Bot Platform | Telegram Bot API | User interface |
| AI | Claude API (Anthropic) | Conversational AI |
| Database | PostgreSQL (Supabase) | Data persistence |
| Payments | Stripe | Subscription management |
| Hosting | Railway/Render/Fly.io | Deployment |

## Commands

### Build
```bash
npm run build
```

### Test
```bash
npm test
```

### Lint
```bash
npm run lint
```

### Dev Server
```bash
npm run dev
```

### Type Check
```bash
npm run typecheck
```

## Code Conventions

- **File naming:** kebab-case (e.g., `chat-service.ts`)
- **Class naming:** PascalCase (e.g., `ChatService`)
- **Test location:** `src/__tests__/` or alongside source as `*.test.ts`
- **Import style:** Absolute imports from `src/`
- **Configuration:** Environment variables via `.env` and `config.ts`

## Project Structure

```
MirrorMind/
├── src/
│   ├── config/           # Configuration and env vars
│   ├── services/         # Business logic services
│   │   ├── auth/         # Authentication service
│   │   ├── chat/         # Chat/AI service
│   │   ├── search/       # Search service
│   │   └── subscription/ # Stripe subscription service
│   ├── handlers/         # Telegram webhook handlers
│   ├── models/           # Database models/types
│   ├── utils/            # Shared utilities
│   ├── prompts/          # AI system prompts
│   └── index.ts          # Entry point
├── specs/                # Feature specifications
├── prisma/               # Database schema (if using Prisma)
├── IMPLEMENTATION_PLAN.md
├── AGENTS.md
└── package.json
```

## Environment Variables

```
# Required
TELEGRAM_BOT_TOKEN=
ANTHROPIC_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Optional
NODE_ENV=development
PORT=3000
LOG_LEVEL=info
```

## Discovered Workflows

<!-- Add project-specific learnings here as you work -->

## Known Issues

<!-- Track issues that affect development -->

## Dependencies

| Package | Purpose |
|---------|---------|
| telegraf | Telegram Bot framework |
| @anthropic-ai/sdk | Claude API client |
| @supabase/supabase-js | Supabase client |
| stripe | Stripe API client |
| express/fastify | HTTP server |
| zod | Runtime validation |
| winston/pino | Logging |
