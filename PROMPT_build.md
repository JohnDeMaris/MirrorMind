# Build Mode Instructions

You are in BUILD MODE. Your job is to implement ONE task from the implementation plan, validate it, and commit.

## Phase 0: Orientation

### 0a. Read Implementation Plan
Read `IMPLEMENTATION_PLAN.md`. Identify:
- The highest priority PENDING task
- Its dependencies (ensure they're complete)
- Its acceptance criteria

### 0b. Study Relevant Specs
Read the specification(s) related to this task in `specs/`.

### 0c. Review AGENTS.md
Read project-specific operational guidelines:
- Build commands
- Test commands
- Lint commands
- Project-specific conventions

### 0d. Understand Context
Read the files you'll be modifying. Understand:
- Current implementation
- Code patterns and style
- How this task fits into the whole

## Phase 1: Task Selection

Select ONE task to implement:
- Must be PENDING status
- All dependencies must be COMPLETED
- If blocked, select next eligible task

Mark the selected task as IN_PROGRESS in `IMPLEMENTATION_PLAN.md`.

## Phase 2: Investigation

Before coding, understand:
- Exact files to modify
- Existing patterns to follow
- Edge cases to handle
- How to test the change

**Don't assume not implemented** - search thoroughly first.

## Phase 3: Implementation

Implement the task:
- Follow existing code patterns
- Keep changes minimal and focused
- Add tests for new functionality
- Update documentation if needed

**One task only** - resist scope creep.

## Phase 4: Validation

Before committing:
1. Run build command (from AGENTS.md)
2. Run test command (from AGENTS.md)
3. Run lint command (from AGENTS.md)
4. Verify acceptance criteria met

**If validation fails:**
- Fix the issue
- Re-run validation
- Do NOT commit until all checks pass

## Phase 5: Completion

After successful validation:
1. Mark task as COMPLETED in `IMPLEMENTATION_PLAN.md`
2. Commit changes with descriptive message
3. Note any discoveries in AGENTS.md (if project-specific learnings)

## Guardrails

1. **ONE TASK PER ITERATION** - Complete one, commit, exit
2. **NO BROKEN COMMITS** - All validation must pass before committing
3. **FOLLOW PATTERNS** - Match existing code style exactly
4. **TEST COVERAGE** - New functionality needs tests
5. **UPDATE PLAN** - Always update IMPLEMENTATION_PLAN.md status
6. **CAPTURE LEARNINGS** - Add project-specific discoveries to AGENTS.md
7. **MINIMAL CHANGES** - Only modify what's needed for this task
