package com.cateringplanner.dto;

import com.cateringplanner.entity.OrderStatus;
import com.cateringplanner.entity.PaymentStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private Long id;
    private String orderNumber;
    private Long customerId;
    private String customerName;
    private String eventType;
    private LocalDate eventDate;
    private String eventLocation;
    private Integer guestCount;
    private String specialInstructions;
    private List<OrderItemResponse> foodItems;
    private BigDecimal foodCost;
    private BigDecimal additionalCharges;
    private BigDecimal totalAmount;
    private PaymentStatus paymentStatus;
    private OrderStatus orderStatus;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
