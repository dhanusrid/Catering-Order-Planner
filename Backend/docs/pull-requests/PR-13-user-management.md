# PR #13: User Management Specification

- **Branch**: `feature/user-management`
- **Related Commit**: `f6d38fa` — Implement user APIs

## Objective
Document user profile management and BCrypt security contract.

## Files Changed
- Backend/docs/modules/user-management.md

## Features Implemented
- Implement user APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
