# Specification: User Onboarding

## Overview

**Topic of Concern:** Initial user setup experience

**Job to Be Done:** When I start using MirrorMind, I want a guided setup that helps me understand the product and configure my preferences, so I can get maximum value from the beginning.

## Context

Onboarding sets the tone for MirrorMind. It explains what the product is (and isn't), captures user preferences, sets up reflection times, and conducts a first guided reflection. Duration: 10-15 minutes.

## Requirements

### Functional Requirements

1. **[REQ-001]** Onboarding flow steps
   1. Welcome & explanation
   2. Consent & privacy
   3. Primary focus area selection
   4. Challenge intensity preference
   5. Reflection time configuration
   6. First guided reflection

2. **[REQ-002]** Welcome message
   - Explain what MirrorMind is
   - Clarify what it's NOT (not a therapist, not generic)
   - Set expectation for challenging but supportive dialogue
   - Mention the book frameworks it draws from

3. **[REQ-003]** Consent and privacy
   - Explain data handling
   - Link to privacy policy
   - Explain what data is stored (conversations, not shared)
   - Require explicit consent to continue

4. **[REQ-004]** Focus area selection
   - Present options: Career, Health, Relationships, Personal Growth
   - Allow selecting primary focus
   - Store in user profile for context in conversations

5. **[REQ-005]** Challenge intensity preference
   - Scale of 1-5
   - Explain what each level means:
     - 1-2: Gentle guide, supportive
     - 3: Balanced, curious questioning
     - 4-5: Direct, firm pushback
   - Store in user_profiles.challenge_tolerance

6. **[REQ-006]** Reflection time configuration
   - Ask for preferred morning reflection time
   - Ask for preferred evening reflection time
   - Ask for preferred weekly review day/time
   - Allow skipping any with option to set later

7. **[REQ-007]** First guided reflection
   - Conduct abbreviated morning intention or goal-setting session
   - Apply Think and Grow Rich "Definite Chief Aim" concept
   - Help user articulate one clear goal
   - Save as first message and first insight

8. **[REQ-008]** Onboarding state tracking
   - Track progress through onboarding steps
   - Allow pausing and resuming
   - Mark onboarding_completed when finished
   - Handle users who skip steps (gentle nudges later)

### Non-Functional Requirements

- **Time:** Complete in under 15 minutes
- **Flexibility:** Allow skipping with option to complete later

## User Stories

### Story 1: New User Onboarding
**As a** new user
**I want** guided setup
**So that** I understand how to use MirrorMind effectively

**Acceptance Criteria:**
- Given first message from new user, when received, then onboarding begins
- Given completing focus area, when done, then preference saved
- Given completing onboarding, when done, then marked complete in database

### Story 2: Resume Onboarding
**As a** user who paused onboarding
**I want** to continue where I left off
**So that** I don't have to restart

**Acceptance Criteria:**
- Given paused onboarding, when returning, then resume from last step
- Given completed steps, when resuming, then skip completed steps

## Technical Notes

- Store onboarding progress in user settings JSONB field
- Use state machine pattern for flow management
- Send "typing" indicator between steps for natural pacing

## Out of Scope

- Framework preference quiz (discover through usage)
- Integration with external accounts
- Tutorial videos

## Open Questions

- [ ] Should we collect email during onboarding? (Default: No, Telegram is primary)
