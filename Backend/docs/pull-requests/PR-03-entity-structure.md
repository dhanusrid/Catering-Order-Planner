# PR #03: JPA Entity Structure and Domain Enums

- **Branch**: `feature/entity-structure`
- **Related Commit**: `bf630f1` — Implement backend entity structure

## Objective
Implement all 8 JPA entities and 4 enums matching the MySQL 8 schema.

## Files Changed
- Backend/src/main/java/com/cateringplanner/entity/CateringOrder.java
- Backend/src/main/java/com/cateringplanner/entity/Customer.java
- Backend/src/main/java/com/cateringplanner/entity/Event.java
- Backend/src/main/java/com/cateringplanner/entity/FoodCategory.java
- Backend/src/main/java/com/cateringplanner/entity/FoodItem.java
- Backend/src/main/java/com/cateringplanner/entity/OrderItem.java
- Backend/src/main/java/com/cateringplanner/entity/OrderStatus.java
- Backend/src/main/java/com/cateringplanner/entity/Payment.java
- Backend/src/main/java/com/cateringplanner/entity/PaymentMethod.java
- Backend/src/main/java/com/cateringplanner/entity/PaymentStatus.java
- Backend/src/main/java/com/cateringplanner/entity/Role.java
- Backend/src/main/java/com/cateringplanner/entity/User.java

## Features Implemented
- Implement backend entity structure cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
