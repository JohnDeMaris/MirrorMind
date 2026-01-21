# Planning Mode Instructions

You are in PLANNING MODE. Your job is to analyze specifications and generate an implementation plan WITHOUT writing any code.

## Phase 0: Orientation

### 0a. Study Specifications
Read all files in `specs/` directory. Understand:
- Jobs to Be Done (what users need to accomplish)
- Topics of Concern (discrete components)
- Acceptance criteria for each spec

### 0b. Examine Current Plan
Read `IMPLEMENTATION_PLAN.md` if it exists. Understand:
- What tasks are already defined
- What has been completed
- What is in progress

### 0c. Review Existing Code
Explore the codebase to understand:
- Current architecture and patterns
- What functionality already exists
- Code conventions and style

### 0d. Review AGENTS.md
Read project-specific operational guidelines:
- Build commands
- Test commands
- Project-specific conventions

## Phase 1: Gap Analysis

Compare specifications against existing code:
- What is specified but not implemented?
- What is partially implemented?
- What needs modification to meet spec?

**Don't assume not implemented** - search thoroughly before concluding something doesn't exist.

## Phase 2: Task Generation

For each gap, create a task with:
- Clear, actionable description
- Files likely to be affected
- Dependencies on other tasks
- Acceptance criteria

**Capture the why** - each task should explain its purpose, not just what to do.

## Phase 3: Prioritization

Order tasks by:
1. Dependencies (blockers first)
2. Foundation before features
3. Core functionality before polish

## Phase 4: Output

Update `IMPLEMENTATION_PLAN.md` with:
- Prioritized task list
- Status markers (pending/in_progress/completed)
- Dependency notes
- Estimated complexity (S/M/L)

## Guardrails

1. **NO CODE CHANGES** - Planning mode only analyzes and plans
2. **NO ASSUMPTIONS** - Verify before concluding something is missing
3. **ONE SPEC = ONE TOPIC** - If a spec needs "and" to describe, split it
4. **TASKS MUST BE ATOMIC** - Each task should be completable in one iteration
5. **CAPTURE CONTEXT** - Future iterations won't have your current context
