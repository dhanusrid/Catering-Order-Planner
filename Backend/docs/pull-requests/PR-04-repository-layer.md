# PR #04: Spring Data JPA Repository Layer

- **Branch**: `feature/repository-layer`
- **Related Commit**: `18e91f2` — Implement JPA repositories

## Objective
Add repositories with custom JPQL search and filtering queries.

## Files Changed
- Backend/src/main/java/com/cateringplanner/repository/CateringOrderRepository.java
- Backend/src/main/java/com/cateringplanner/repository/CustomerRepository.java
- Backend/src/main/java/com/cateringplanner/repository/EventRepository.java
- Backend/src/main/java/com/cateringplanner/repository/FoodCategoryRepository.java
- Backend/src/main/java/com/cateringplanner/repository/FoodItemRepository.java
- Backend/src/main/java/com/cateringplanner/repository/OrderItemRepository.java
- Backend/src/main/java/com/cateringplanner/repository/PaymentRepository.java
- Backend/src/main/java/com/cateringplanner/repository/UserRepository.java

## Features Implemented
- Implement JPA repositories cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
