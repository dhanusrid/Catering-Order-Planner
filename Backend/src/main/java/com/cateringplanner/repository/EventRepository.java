package com.cateringplanner.repository;

import com.cateringplanner.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByEventDateGreaterThanEqualOrderByEventDateAsc(LocalDate date);
    List<Event> findByEventDateOrderByIdAsc(LocalDate date);
    Optional<Event> findByOrderId(Long orderId);
    boolean existsByOrderId(Long orderId);
    boolean existsByOrderIdAndIdNot(Long orderId, Long id);
}
