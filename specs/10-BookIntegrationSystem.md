# Specification: Book Integration System

## Overview

**Topic of Concern:** Framework selection and application from self-help books

**Job to Be Done:** When I'm discussing a topic, I want the AI to naturally reference relevant book frameworks, so I can apply proven methodologies to my situation.

## Context

MirrorMind integrates wisdom from five books: Think and Grow Rich, Atomic Habits, Getting Things Done, Extreme Ownership, and Give and Take. The system selects relevant frameworks based on conversation context.

## Requirements

### Functional Requirements

1. **[REQ-001]** Book data storage
   Store in `books` table:
   - Title, author
   - Summary (brief description)
   - Core thesis (main argument in one sentence)

2. **[REQ-002]** Framework data storage
   Store in `frameworks` table:
   - Name (e.g., "Four Laws of Behavior Change")
   - Description
   - Principles (array of steps/components)
   - Triggers (keywords/phrases that suggest relevance)
   - Application prompts (questions to apply framework)
   - Example dialogues (sample interactions)

3. **[REQ-003]** Seed MVP book data
   **Think and Grow Rich:**
   - Definite Chief Aim
   - The Six Steps
   - Autosuggestion

   **Atomic Habits:**
   - Four Laws (Obvious, Attractive, Easy, Satisfying)
   - Habit Stacking
   - Identity-Based Habits
   - Two-Minute Rule

   **Getting Things Done:**
   - Five Stages (Capture, Clarify, Organize, Reflect, Engage)
   - Next Action
   - Weekly Review
   - Two-Minute Rule (GTD version)

   **Extreme Ownership:**
   - Extreme Ownership principle
   - Prioritize and Execute
   - Simple
   - Cover and Move

   **Give and Take:**
   - Giver/Taker/Matcher
   - Otherish Giving
   - Five-Minute Favor

4. **[REQ-004]** Context engine for framework selection
   Select frameworks based on:
   - Keyword matching (message contains trigger words)
   - Session type (morning → Think and Grow Rich)
   - Recent conversation (if discussing habits, continue Atomic Habits)
   - User preference (if they've indicated affinity)

5. **[REQ-005]** Framework injection into prompts
   - Include selected framework(s) in system prompt
   - Provide framework name, description, principles
   - Provide application prompts for AI to use
   - Limit to 2-3 frameworks per response to avoid overload

6. **[REQ-006]** Natural framework reference
   AI should:
   - Introduce framework with attribution ("James Clear calls this...")
   - Explain concept briefly when first mentioned
   - Weave into questions, not lecture
   - Use framework as tool, not dogma

7. **[REQ-007]** Track framework usage
   - Store which frameworks were used in each message
   - Track user engagement per framework
   - Build framework_affinity in user profile over time

### Non-Functional Requirements

- **Extensibility:** New books can be added via database, not code changes
- **Quality:** Frameworks should feel naturally integrated, not forced

## User Stories

### Story 1: Relevant Framework Reference
**As a** user discussing a challenge
**I want** relevant framework referenced
**So that** I can apply proven methods

**Acceptance Criteria:**
- Given discussing habit struggle, when AI responds, then Atomic Habits referenced
- Given discussing blame, when AI responds, then Extreme Ownership applied
- Given framework introduced, when shown, then brief explanation included

### Story 2: Framework Search
**As a** user
**I want** to find past uses of a framework
**So that** I can review how I've applied it

**Acceptance Criteria:**
- Given `/search framework:atomic-habits`, when sent, then relevant conversations returned
- Given framework usage, when stored, then searchable by framework name

## Technical Notes

- Seed data via database migration or seed script
- Consider caching frequently used frameworks
- Framework selection algorithm can be prompt-engineered

## Out of Scope

- User-requested book additions (V2)
- Framework effectiveness tracking
- A/B testing framework selection

## Open Questions

- [ ] Should users be able to disable specific frameworks?
