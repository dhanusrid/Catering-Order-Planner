# PR #34: JUnit 5 and Mockito Backend Tests

- **Branch**: `feature/backend-testing`
- **Related Commit**: `3035dcb` — Add backend unit and integration tests

## Objective
Add SpringBootTest context test and 6 service unit test suites.

## Files Changed
- Backend/src/test/java/com/cateringplanner/CateringPlannerApplicationTests.java
- Backend/src/test/java/com/cateringplanner/service/AuthServiceTest.java
- Backend/src/test/java/com/cateringplanner/service/CustomerServiceTest.java
- Backend/src/test/java/com/cateringplanner/service/DashboardServiceTest.java
- Backend/src/test/java/com/cateringplanner/service/FoodAndCategoryServiceTest.java
- Backend/src/test/java/com/cateringplanner/service/OrderServiceTest.java
- Backend/src/test/java/com/cateringplanner/service/PaymentServiceTest.java

## Features Implemented
- Add backend unit and integration tests cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
