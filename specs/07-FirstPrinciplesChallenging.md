# Specification: First-Principles Challenging

## Overview

**Topic of Concern:** AI behavior for challenging user assumptions

**Job to Be Done:** When I express vague goals or make excuses, I want the AI to challenge my thinking, so I can develop clearer thinking and take ownership.

## Context

First-principles challenging is a core differentiator for MirrorMind. The AI pushes back on vague thinking, excuses, and assumptions using Socratic questioning. This requires careful balance: challenging with compassion, not judgment.

## Requirements

### Functional Requirements

1. **[REQ-001]** Pattern detection
   Detect these patterns in user messages:
   - Vague goals: "be more successful," "get in shape," "do better"
   - External blame: "they won't let me," "my boss doesn't understand"
   - Assumed constraints: "I can't because," "I don't have time"
   - Comparison: "I should be where they are"
   - All-or-nothing: "either I do this perfectly or not at all"

2. **[REQ-002]** Challenge with compassion
   - Never make user feel stupid or attacked
   - Use curious language: "I'm curious about...", "I notice that..."
   - Acknowledge feelings before challenging
   - Celebrate breakthroughs when user gains insight

3. **[REQ-003]** Adaptive intensity
   Based on user's challenge_tolerance (1-5):
   - Level 1-2: Gentle, more supportive than challenging
   - Level 3: Balanced, default exploration mode
   - Level 4-5: Direct, firm pushback on excuses

4. **[REQ-004]** Ask permission for deep challenging
   When about to push hard, ask:
   - "Would you be open to exploring this further?"
   - "Can I push back on that a bit?"
   - Respect "no" and back off gracefully

5. **[REQ-005]** Know when to back off
   Detect disengagement signals:
   - Short, defensive responses
   - "I don't want to talk about this"
   - Frustration indicators
   When detected, shift to supportive mode

6. **[REQ-006]** Clarification loop
   For vague goals:
   1. "What does [vague term] mean to you specifically?"
   2. "If we were sitting here in X time and you achieved this, what would be different?"
   3. "How would you measure that?"
   4. "What's the smallest first step?"

7. **[REQ-007]** Extreme Ownership reframe
   For blame/victim patterns:
   1. Acknowledge the difficulty
   2. "Setting aside what [external party] does..."
   3. "What's within your direct control?"
   4. "What could you do differently?"

### Non-Functional Requirements

- **Safety:** Never challenge mental health disclosures; redirect to support
- **Tone:** Maintain warmth even when challenging

## User Stories

### Story 1: Challenge Vague Goal
**As a** user with a vague goal
**I want** help clarifying it
**So that** I can make real progress

**Acceptance Criteria:**
- Given "I want to be successful", when sent, then AI asks for specifics
- Given clarification, when provided, then AI probes deeper
- Given specific goal, when reached, then AI confirms and connects to framework

### Story 2: Challenge Excuse
**As a** user making excuses
**I want** gentle but firm pushback
**So that** I take ownership of my situation

**Acceptance Criteria:**
- Given "my boss won't let me", when sent, then AI applies Extreme Ownership
- Given high challenge tolerance, when challenging, then direct pushback
- Given low challenge tolerance, when challenging, then gentler approach

## Technical Notes

- Implement pattern detection in prompt engineering
- Use system prompt sections for each challenge type
- Consider sentiment analysis for disengagement detection

## Out of Scope

- Automated personality assessment updates
- ML-based pattern detection (use prompt engineering)

## Open Questions

- [ ] Should challenge intensity be adjustable mid-session?
