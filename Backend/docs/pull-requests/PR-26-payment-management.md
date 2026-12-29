# PR #26: Payment Management and Balance APIs

- **Branch**: `feature/payment-management`
- **Related Commit**: `49a63df` — Implement payment APIs

## Objective
Implement PaymentService, pending balance calculation, and PaymentController.

## Files Changed
- Backend/src/main/java/com/cateringplanner/controller/PaymentController.java
- Backend/src/main/java/com/cateringplanner/service/PaymentService.java
- Backend/src/main/java/com/cateringplanner/service/impl/PaymentServiceImpl.java

## Features Implemented
- Implement payment APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
