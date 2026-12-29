# PR #27: Invoice Management Specification

- **Branch**: `feature/invoice-management`
- **Related Commit**: `d9efb0c` — Implement invoice APIs

## Objective
Document invoice summaries derived from orders and payment records.

## Files Changed
- Backend/docs/modules/invoice-management.md

## Features Implemented
- Implement invoice APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
