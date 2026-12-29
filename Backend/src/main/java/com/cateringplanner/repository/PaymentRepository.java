package com.cateringplanner.repository;

import com.cateringplanner.entity.Payment;
import com.cateringplanner.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByOrderIdOrderByPaymentDateDesc(Long orderId);
    List<Payment> findAllByOrderByPaymentDateDesc();
    List<Payment> findByPaymentDateBetweenOrderByPaymentDateDesc(LocalDateTime start, LocalDateTime end);

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.order.id = :orderId AND p.paymentStatus IN :statuses")
    BigDecimal sumAmountByOrderIdAndStatuses(@Param("orderId") Long orderId,
                                             @Param("statuses") List<PaymentStatus> statuses);
}
