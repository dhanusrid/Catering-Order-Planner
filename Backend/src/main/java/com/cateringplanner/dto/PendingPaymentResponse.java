package com.cateringplanner.dto;

import com.cateringplanner.entity.PaymentStatus;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PendingPaymentResponse {
    private Long orderId;
    private String orderNumber;
    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private BigDecimal pendingAmount;
    private PaymentStatus paymentStatus;
}
