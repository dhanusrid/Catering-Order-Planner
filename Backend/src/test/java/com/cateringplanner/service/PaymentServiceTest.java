package com.cateringplanner.service;

import com.cateringplanner.dto.PaymentRequest;
import com.cateringplanner.dto.PaymentResponse;
import com.cateringplanner.dto.PendingPaymentResponse;
import com.cateringplanner.entity.*;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.PaymentRepository;
import com.cateringplanner.service.impl.PaymentServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;
    @Mock
    private CateringOrderRepository orderRepository;

    @InjectMocks
    private PaymentServiceImpl paymentService;

    @Test
    void recordPayment_updatesOrderStatusToPartiallyPaid() {
        CateringOrder order = CateringOrder.builder()
                .id(10L)
                .orderNumber("COP-2026-1001")
                .totalAmount(new BigDecimal("1000.00"))
                .paymentStatus(PaymentStatus.PENDING)
                .build();

        PaymentRequest request = PaymentRequest.builder()
                .orderId(10L)
                .amount(new BigDecimal("400.00"))
                .paymentMethod(PaymentMethod.UPI)
                .paymentStatus(PaymentStatus.PAID)
                .transactionReference("TXN-123")
                .build();

        when(orderRepository.findById(10L)).thenReturn(Optional.of(order));
        when(paymentRepository.save(any(Payment.class))).thenAnswer(inv -> {
            Payment p = inv.getArgument(0);
            p.setId(5L);
            return p;
        });
        when(paymentRepository.sumAmountByOrderIdAndStatuses(any(), any()))
                .thenReturn(new BigDecimal("400.00"));
        when(paymentRepository.findByOrderIdOrderByPaymentDateDesc(10L))
                .thenReturn(List.of());

        PaymentResponse resp = paymentService.recordPayment(request);

        assertEquals(5L, resp.getId());
        assertEquals(new BigDecimal("400.00"), resp.getAmount());
        assertEquals(PaymentStatus.PARTIALLY_PAID, order.getPaymentStatus());
    }

    @Test
    void calculatePendingPayment_returnsRemainingBalance() {
        CateringOrder order = CateringOrder.builder()
                .id(10L)
                .orderNumber("COP-2026-1001")
                .totalAmount(new BigDecimal("1500.00"))
                .paymentStatus(PaymentStatus.PARTIALLY_PAID)
                .build();

        when(orderRepository.findById(10L)).thenReturn(Optional.of(order));
        when(paymentRepository.sumAmountByOrderIdAndStatuses(any(), any()))
                .thenReturn(new BigDecimal("600.00"));

        PendingPaymentResponse pending = paymentService.calculatePendingPayment(10L);

        assertEquals(new BigDecimal("1500.00"), pending.getTotalAmount());
        assertEquals(new BigDecimal("600.00"), pending.getPaidAmount());
        assertEquals(new BigDecimal("900.00"), pending.getPendingAmount());
    }
}
