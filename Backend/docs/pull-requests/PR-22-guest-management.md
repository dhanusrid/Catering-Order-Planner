# PR #22: Guest Count Management Specification

- **Branch**: `feature/guest-management`
- **Related Commit**: `2502649` — Implement guest APIs

## Objective
Document guest count validation across order, item, and event layers.

## Files Changed
- Backend/docs/modules/guest-management.md

## Features Implemented
- Implement guest APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
