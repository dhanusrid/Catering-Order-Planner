package com.cateringplanner.service.impl;

import com.cateringplanner.dto.PaymentRequest;
import com.cateringplanner.dto.PaymentResponse;
import com.cateringplanner.dto.PendingPaymentResponse;
import com.cateringplanner.entity.CateringOrder;
import com.cateringplanner.entity.Payment;
import com.cateringplanner.entity.PaymentStatus;
import com.cateringplanner.exception.InvalidOrderException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.PaymentRepository;
import com.cateringplanner.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final CateringOrderRepository orderRepository;

    @Override
    @Transactional
    public PaymentResponse recordPayment(PaymentRequest request) {
        CateringOrder order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", request.getOrderId()));

        if (request.getAmount() == null || request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidOrderException("Payment amount must be greater than zero");
        }

        Payment payment = Payment.builder()
                .order(order)
                .amount(request.getAmount().setScale(2, RoundingMode.HALF_UP))
                .paymentMethod(request.getPaymentMethod())
                .paymentStatus(request.getPaymentStatus() != null ? request.getPaymentStatus() : PaymentStatus.PAID)
                .transactionReference(request.getTransactionReference())
                .paymentDate(request.getPaymentDate() != null ? request.getPaymentDate() : LocalDateTime.now())
                .build();

        Payment saved = paymentRepository.save(payment);
        recalculateOrderPaymentStatus(order);
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAllByOrderByPaymentDateDesc().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentHistory() {
        return getAllPayments();
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "id", id));
        return toResponse(payment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentsByOrderId(Long orderId) {
        if (!orderRepository.existsById(orderId)) {
            throw new ResourceNotFoundException("CateringOrder", "id", orderId);
        }
        return paymentRepository.findByOrderIdOrderByPaymentDateDesc(orderId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public PaymentResponse updatePaymentStatus(Long id, PaymentStatus status) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "id", id));
        payment.setPaymentStatus(status);
        Payment saved = paymentRepository.save(payment);
        recalculateOrderPaymentStatus(saved.getOrder());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PendingPaymentResponse calculatePendingPayment(Long orderId) {
        CateringOrder order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", orderId));

        BigDecimal paid = paymentRepository.sumAmountByOrderIdAndStatuses(
                orderId,
                List.of(PaymentStatus.PAID, PaymentStatus.PARTIALLY_PAID)
        );
        if (paid == null) {
            paid = BigDecimal.ZERO;
        }
        paid = paid.setScale(2, RoundingMode.HALF_UP);
        BigDecimal total = order.getTotalAmount().setScale(2, RoundingMode.HALF_UP);
        BigDecimal pending = total.subtract(paid).max(BigDecimal.ZERO).setScale(2, RoundingMode.HALF_UP);

        return PendingPaymentResponse.builder()
                .orderId(order.getId())
                .orderNumber(order.getOrderNumber())
                .totalAmount(total)
                .paidAmount(paid)
                .pendingAmount(pending)
                .paymentStatus(order.getPaymentStatus())
                .build();
    }

    private void recalculateOrderPaymentStatus(CateringOrder order) {
        BigDecimal paid = paymentRepository.sumAmountByOrderIdAndStatuses(
                order.getId(),
                List.of(PaymentStatus.PAID, PaymentStatus.PARTIALLY_PAID)
        );
        if (paid == null) {
            paid = BigDecimal.ZERO;
        }

        List<Payment> allPayments = paymentRepository.findByOrderIdOrderByPaymentDateDesc(order.getId());
        if (paid.compareTo(order.getTotalAmount()) >= 0 && order.getTotalAmount().compareTo(BigDecimal.ZERO) > 0) {
            order.setPaymentStatus(PaymentStatus.PAID);
        } else if (paid.compareTo(BigDecimal.ZERO) > 0) {
            order.setPaymentStatus(PaymentStatus.PARTIALLY_PAID);
        } else if (!allPayments.isEmpty() && allPayments.stream().allMatch(p -> p.getPaymentStatus() == PaymentStatus.REFUNDED)) {
            order.setPaymentStatus(PaymentStatus.REFUNDED);
        } else if (!allPayments.isEmpty() && allPayments.stream().allMatch(p -> p.getPaymentStatus() == PaymentStatus.FAILED)) {
            order.setPaymentStatus(PaymentStatus.FAILED);
        } else {
            order.setPaymentStatus(PaymentStatus.PENDING);
        }
        orderRepository.save(order);
    }

    private PaymentResponse toResponse(Payment payment) {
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
