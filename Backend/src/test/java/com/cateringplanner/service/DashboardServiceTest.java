package com.cateringplanner.service;

import com.cateringplanner.dto.DashboardStatsResponse;
import com.cateringplanner.entity.CateringOrder;
import com.cateringplanner.entity.OrderStatus;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.EventRepository;
import com.cateringplanner.repository.FoodItemRepository;
import com.cateringplanner.repository.OrderItemRepository;
import com.cateringplanner.service.impl.DashboardServiceImpl;
import com.cateringplanner.service.impl.OrderServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock
    private CateringOrderRepository orderRepository;
    @Mock
    private CustomerRepository customerRepository;
    @Mock
    private EventRepository eventRepository;
    @Mock
    private OrderItemRepository orderItemRepository;
    @Mock
    private FoodItemRepository foodItemRepository;

    private DashboardServiceImpl dashboardService;

    @BeforeEach
    void setUp() {
        OrderServiceImpl orderService = new OrderServiceImpl(orderRepository, customerRepository, foodItemRepository);
        dashboardService = new DashboardServiceImpl(
                orderRepository,
                customerRepository,
                eventRepository,
                orderItemRepository,
                orderService
        );
    }

    @Test
    void getStats_excludesCancelledOrdersFromRevenue() {
        CateringOrder o1 = CateringOrder.builder()
                .orderStatus(OrderStatus.COMPLETED)
                .eventDate(LocalDate.of(2026, 12, 1))
                .totalAmount(new BigDecimal("1000.00"))
                .build();
        CateringOrder o2 = CateringOrder.builder()
                .orderStatus(OrderStatus.PENDING)
                .eventDate(LocalDate.of(2026, 12, 15))
                .totalAmount(new BigDecimal("500.00"))
                .build();
        CateringOrder o3 = CateringOrder.builder()
                .orderStatus(OrderStatus.CANCELLED)
                .eventDate(LocalDate.of(2026, 12, 20))
                .totalAmount(new BigDecimal("9999.00"))
                .build();

        when(orderRepository.findAll()).thenReturn(List.of(o1, o2, o3));
        when(customerRepository.count()).thenReturn(4L);
        when(eventRepository.findByEventDateGreaterThanEqualOrderByEventDateAsc(any())).thenReturn(List.of());
        when(orderRepository.countByOrderStatus(any())).thenReturn(1L);

        DashboardStatsResponse stats = dashboardService.getStats();

        assertEquals(3L, stats.getTotalOrders());
        assertEquals(4L, stats.getTotalCustomers());
        assertEquals(new BigDecimal("1500.00"), stats.getTotalRevenue());
        assertEquals(1L, stats.getPendingOrders());
        assertEquals(1L, stats.getCompletedOrders());
    }
}
