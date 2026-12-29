# PR #20: Catering Order APIs and Cost Calculation

- **Branch**: `feature/order-management`
- **Related Commit**: `1de4c6d` — Implement order APIs

## Objective
Implement OrderService, BigDecimal DB-backed cost calculation, and OrderController.

## Files Changed
- Backend/src/main/java/com/cateringplanner/controller/OrderController.java
- Backend/src/main/java/com/cateringplanner/service/OrderService.java
- Backend/src/main/java/com/cateringplanner/service/impl/OrderServiceImpl.java

## Features Implemented
- Implement order APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
