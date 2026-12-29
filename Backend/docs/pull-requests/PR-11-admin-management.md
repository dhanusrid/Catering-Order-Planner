# PR #11: Admin Management Access Controls

- **Branch**: `feature/admin-management`
- **Related Commit**: `9d4d8cc` — Implement admin APIs

## Objective
Document and finalize ADMIN/MANAGER role-based authorization rules.

## Files Changed
- Backend/docs/modules/admin-management.md

## Features Implemented
- Implement admin APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
