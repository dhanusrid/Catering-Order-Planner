package com.cateringplanner.repository;

import com.cateringplanner.entity.CateringOrder;
import com.cateringplanner.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface CateringOrderRepository extends JpaRepository<CateringOrder, Long> {
    Optional<CateringOrder> findByOrderNumber(String orderNumber);
    List<CateringOrder> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
    List<CateringOrder> findTop10ByOrderByCreatedAtDesc();
    long countByOrderStatus(OrderStatus status);
    boolean existsByCustomerId(Long customerId);

    @Query("SELECT DISTINCT o FROM CateringOrder o " +
            "JOIN FETCH o.customer c " +
            "WHERE (:search IS NULL OR " +
            "   LOWER(o.orderNumber) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "   LOWER(c.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "   LOWER(o.eventType) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "   LOWER(o.eventLocation) LIKE LOWER(CONCAT('%', :search, '%'))) " +
            "AND (:status IS NULL OR o.orderStatus = :status) " +
            "AND (:eventDate IS NULL OR o.eventDate = :eventDate) " +
            "ORDER BY o.createdAt DESC")
    List<CateringOrder> findWithFilters(@Param("search") String search,
                                        @Param("status") OrderStatus status,
                                        @Param("eventDate") LocalDate eventDate);

    @Query("SELECT o FROM CateringOrder o WHERE o.eventDate BETWEEN :startDate AND :endDate ORDER BY o.eventDate ASC")
    List<CateringOrder> findByEventDateBetween(@Param("startDate") LocalDate startDate,
                                               @Param("endDate") LocalDate endDate);
}
