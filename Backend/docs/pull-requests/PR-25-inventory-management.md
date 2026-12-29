# PR #25: Inventory Management Specification

- **Branch**: `feature/inventory-management`
- **Related Commit**: `4d7c30c` — Implement inventory APIs

## Objective
Document dish availability toggling and future inventory extension contract.

## Files Changed
- Backend/docs/modules/inventory-management.md

## Features Implemented
- Implement inventory APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
