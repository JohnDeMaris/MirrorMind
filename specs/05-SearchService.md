# Specification: Search Service

## Overview

**Topic of Concern:** Searching conversation history

**Job to Be Done:** When I want to find past conversations, I want to search by keyword, date, or topic, so I can recall previous insights and commitments.

## Context

MirrorMind stores all conversations and makes them searchable. Users can search via `/search [query]` command in Telegram. Results are summarized and paginated.

## Requirements

### Functional Requirements

1. **[REQ-001]** Parse search query
   - Extract keywords from query
   - Detect date ranges (e.g., "last week", "january")
   - Detect topic filters (e.g., "topic:career")
   - Detect special searches (e.g., "commitments", "frameworks:atomic-habits")

2. **[REQ-002]** Execute full-text search
   - Use PostgreSQL full-text search with `to_tsvector` and `plainto_tsquery`
   - Search across message content
   - Filter by user ID (users only see own messages)
   - Apply date range filters if specified

3. **[REQ-003]** Rank and format results
   - Order by relevance (ts_rank) then by date
   - Return top 5 results initially
   - Format results showing:
     - Date of conversation
     - Brief excerpt with search terms highlighted
     - Session type (morning, evening, etc.)
   - Include option to "show more"

4. **[REQ-004]** Commitment search
   - Special query: `/search commitments`
   - Returns list of commitments with status
   - Filterable by status (pending, completed)
   - Shows due dates if set

5. **[REQ-005]** Framework search
   - Special query: `/search framework:[name]`
   - Returns conversations where specific framework was used
   - e.g., `/search framework:extreme-ownership`

6. **[REQ-006]** Pagination
   - Initial results: 5 items
   - "Show more" option for next page
   - Track pagination state per user session

### Non-Functional Requirements

- **Performance:** Search results returned in < 3 seconds
- **Privacy:** Users can only search their own messages

## User Stories

### Story 1: Keyword Search
**As a** user
**I want** to search my conversation history
**So that** I can find past insights

**Acceptance Criteria:**
- Given `/search career`, when executed, then returns conversations about career
- Given search with no matches, when executed, then friendly "no results" message
- Given many results, when showing, then paginated with "show more" option

### Story 2: Commitment Search
**As a** user
**I want** to see my commitments
**So that** I can track what I've promised to do

**Acceptance Criteria:**
- Given `/search commitments`, when executed, then all commitments listed
- Given commitments with due dates, when listed, then due dates shown
- Given completed commitments, when filtering, then only pending shown

## Technical Notes

- Use PostgreSQL's built-in full-text search
- Create GIN index on messages.content
- Consider adding tsheadline for result excerpts

## Out of Scope

- Semantic/vector search (V2 feature)
- Search across other users' conversations
- Saved searches

## Open Questions

- [ ] Should we highlight search terms in results? (Default: Yes, using tsheadline)
