package com.cateringplanner.util;

import com.cateringplanner.dto.*;
import com.cateringplanner.entity.*;

/**
 * Stateless DTO mapping helpers for Catering Order Planner entities.
 * Keeps conversion logic centralized and reusable across services.
 */
public final class EntityMapper {

    private EntityMapper() {
    }

    public static UserProfileResponse toUserProfile(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .title(user.getTitle())
                .active(user.getActive())
                .createdAt(user.getCreatedAt())
                .build();
    }

    public static CategoryResponse toCategoryResponse(FoodCategory category, long itemCount) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .imageUrl(category.getImageUrl())
                .itemCount(itemCount)
                .createdAt(category.getCreatedAt())
                .build();
    }

    public static FoodItemResponse toFoodItemResponse(FoodItem item) {
        return FoodItemResponse.builder()
                .id(item.getId())
                .foodName(item.getFoodName())
                .description(item.getDescription())
                .categoryId(item.getCategory().getId())
                .categoryName(item.getCategory().getName())
                .pricePerPerson(item.getPricePerPerson())
                .imageUrl(item.getImageUrl())
                .available(item.getAvailable())
                .isVeg(item.getIsVeg())
                .popular(item.getPopular())
                .createdAt(item.getCreatedAt())
                .build();
    }

    public static EventResponse toEventResponse(Event event) {
        return EventResponse.builder()
                .id(event.getId())
                .eventName(event.getEventName())
                .eventType(event.getEventType())
                .eventDate(event.getEventDate())
                .eventLocation(event.getEventLocation())
                .guestCount(event.getGuestCount())
                .orderId(event.getOrder() != null ? event.getOrder().getId() : null)
                .orderNumber(event.getOrder() != null ? event.getOrder().getOrderNumber() : null)
                .description(event.getDescription())
                .createdAt(event.getCreatedAt())
                .build();
    }

    public static PaymentResponse toPaymentResponse(Payment payment) {
        return PaymentResponse.builder()
                .id(payment.getId())
                .orderId(payment.getOrder().getId())
                .orderNumber(payment.getOrder().getOrderNumber())
                .amount(payment.getAmount())
                .paymentMethod(payment.getPaymentMethod())
                .paymentStatus(payment.getPaymentStatus())
                .transactionReference(payment.getTransactionReference())
                .paymentDate(payment.getPaymentDate())
                .build();
    }
}
