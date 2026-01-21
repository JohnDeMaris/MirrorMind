# Specification: Structured Reflection Sessions

## Overview

**Topic of Concern:** Guided reflection sessions at optimal times

**Job to Be Done:** When it's time for my reflection, I want guided questions that follow proven frameworks, so I can develop consistent reflection habits.

## Context

MirrorMind offers structured sessions: Morning Intention (5 min), Evening Review (10 min), Weekly Review (15-20 min), and on-demand Challenge Processing. Users configure their preferred times and receive notifications.

## Requirements

### Functional Requirements

1. **[REQ-001]** Session type definitions
   | Session Type | Duration | Framework Basis |
   |--------------|----------|-----------------|
   | Morning Intention | 5 min | Think and Grow Rich (Definite Chief Aim) |
   | Evening Review | 10 min | GTD (Daily Review) + Atomic Habits |
   | Weekly Review | 15-20 min | GTD (Weekly Review) |
   | Challenge Processing | 10-15 min | Extreme Ownership |

2. **[REQ-002]** Session scheduling
   - Users configure preferred times via onboarding or settings
   - System stores times in user settings (JSONB field)
   - Cron job or scheduled task checks for due sessions
   - Send notification: "Ready for your [session] review?"

3. **[REQ-003]** Session flow management
   - Track current session state (started, in_progress, completed)
   - Guide through structured question sequence
   - Allow interruption and resumption
   - Mark session complete after final question

4. **[REQ-004]** Morning Intention session
   - Question 1: "What's the most important thing you want to accomplish today?"
   - Challenge vague answers using first-principles
   - Question 2: "What obstacles might get in your way?"
   - Question 3: "How will you handle those obstacles?"
   - Summary: Recap intention and commitment

5. **[REQ-005]** Evening Review session
   - Question 1: "What did you accomplish today?"
   - Question 2: "What did you learn today?"
   - Question 3: "What would you do differently?"
   - Question 4: "What are you grateful for?"
   - Reference morning intention if one was set
   - Summary: Key insights and any commitments

6. **[REQ-006]** Weekly Review session
   - Review commitments from past week
   - Progress check on larger goals
   - Question: "What worked well this week?"
   - Question: "What didn't go as planned?"
   - Question: "What are your priorities for next week?"
   - Summary: Weekly insights and upcoming focus

7. **[REQ-007]** Challenge Processing session (on-demand)
   - Triggered when user expresses frustration or challenge
   - Apply Extreme Ownership framework
   - Question: "What happened?"
   - Question: "What's within your control?"
   - Question: "What could you have done differently?"
   - Question: "What will you do now?"

8. **[REQ-008]** Session history and follow-up
   - Tag all session messages with session_type
   - Track commitments made during sessions
   - Follow up on commitments in relevant future sessions

### Non-Functional Requirements

- **Reliability:** Notifications delivered within 5 minutes of scheduled time
- **Flexibility:** Sessions can be skipped or rescheduled

## User Stories

### Story 1: Morning Intention
**As a** user starting my day
**I want** guided morning reflection
**So that** I set clear intentions

**Acceptance Criteria:**
- Given configured morning time, when time arrives, then receive prompt
- Given starting session, when engaging, then guided through questions
- Given vague answer, when submitted, then AI challenges for specificity

### Story 2: Weekly Review
**As a** user planning my week
**I want** structured weekly review
**So that** I stay aligned with larger goals

**Acceptance Criteria:**
- Given Sunday evening, when weekly review time, then receive prompt
- Given past week commitments, when reviewing, then shown for reflection
- Given completing review, when done, then priorities for next week captured

## Technical Notes

- Use node-cron or similar for scheduling
- Store session state in Redis or database
- Consider timezone handling for notifications

## Out of Scope

- Integration with calendar apps
- Multiple sessions per type per day
- Custom session types

## Open Questions

- [ ] How to handle missed notifications? (Default: Send later or skip)
