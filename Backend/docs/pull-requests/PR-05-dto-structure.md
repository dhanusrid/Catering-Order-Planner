# PR #05: Request and Response DTO Structure

- **Branch**: `feature/dto-structure`
- **Related Commit**: `4cbb097` — Add request and response DTOs

## Objective
Add validated DTO classes across all backend modules.

## Files Changed
- Backend/src/main/java/com/cateringplanner/dto/AuthResponse.java
- Backend/src/main/java/com/cateringplanner/dto/AvailabilityUpdateRequest.java
- Backend/src/main/java/com/cateringplanner/dto/CategoryRequest.java
- Backend/src/main/java/com/cateringplanner/dto/CategoryResponse.java
- Backend/src/main/java/com/cateringplanner/dto/CustomerRequest.java
- Backend/src/main/java/com/cateringplanner/dto/CustomerResponse.java
- Backend/src/main/java/com/cateringplanner/dto/DashboardStatsResponse.java
- Backend/src/main/java/com/cateringplanner/dto/EventRequest.java
- Backend/src/main/java/com/cateringplanner/dto/EventResponse.java
- Backend/src/main/java/com/cateringplanner/dto/FoodItemRequest.java
- Backend/src/main/java/com/cateringplanner/dto/FoodItemResponse.java
- Backend/src/main/java/com/cateringplanner/dto/LoginRequest.java
- Backend/src/main/java/com/cateringplanner/dto/MonthlyRevenuePoint.java
- Backend/src/main/java/com/cateringplanner/dto/OrderItemRequest.java
- Backend/src/main/java/com/cateringplanner/dto/OrderItemResponse.java
- Backend/src/main/java/com/cateringplanner/dto/OrderRequest.java
- Backend/src/main/java/com/cateringplanner/dto/OrderResponse.java
- Backend/src/main/java/com/cateringplanner/dto/OrderStatusUpdateRequest.java
- Backend/src/main/java/com/cateringplanner/dto/PaymentRequest.java
- Backend/src/main/java/com/cateringplanner/dto/PaymentResponse.java
- Backend/src/main/java/com/cateringplanner/dto/PaymentStatusUpdateRequest.java
- Backend/src/main/java/com/cateringplanner/dto/PendingPaymentResponse.java
- Backend/src/main/java/com/cateringplanner/dto/PopularFoodResponse.java
- Backend/src/main/java/com/cateringplanner/dto/RegisterRequest.java
- Backend/src/main/java/com/cateringplanner/dto/UserProfileResponse.java

## Features Implemented
- Add request and response DTOs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
