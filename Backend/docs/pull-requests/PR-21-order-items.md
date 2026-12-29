# PR #21: Order Items Management Specification

- **Branch**: `feature/order-items`
- **Related Commit**: `58a9955` — Implement order item APIs

## Objective
Document OrderItem snapshot pricing and DB trigger subtotal integrity.

## Files Changed
- Backend/docs/modules/order-items.md

## Features Implemented
- Implement order item APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
