package com.cateringplanner.service;

import com.cateringplanner.dto.PaymentRequest;
import com.cateringplanner.dto.PaymentResponse;
import com.cateringplanner.dto.PendingPaymentResponse;
import com.cateringplanner.entity.PaymentStatus;

import java.util.List;

public interface PaymentService {
    PaymentResponse recordPayment(PaymentRequest request);
    List<PaymentResponse> getAllPayments();
    List<PaymentResponse> getPaymentHistory();
    PaymentResponse getPaymentById(Long id);
    List<PaymentResponse> getPaymentsByOrderId(Long orderId);
    PaymentResponse updatePaymentStatus(Long id, PaymentStatus status);
    PendingPaymentResponse calculatePendingPayment(Long orderId);
}
