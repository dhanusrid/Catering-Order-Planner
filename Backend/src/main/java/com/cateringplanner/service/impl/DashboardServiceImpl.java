package com.cateringplanner.service.impl;

import com.cateringplanner.dto.*;
import com.cateringplanner.entity.CateringOrder;
import com.cateringplanner.entity.OrderItem;
import com.cateringplanner.entity.OrderStatus;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.EventRepository;
import com.cateringplanner.repository.OrderItemRepository;
import com.cateringplanner.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private static final DateTimeFormatter MONTH_FORMAT = DateTimeFormatter.ofPattern("MMM yyyy");

    private final CateringOrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final EventRepository eventRepository;
    private final OrderItemRepository orderItemRepository;
    private final OrderServiceImpl orderService;

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsResponse getStats() {
        List<CateringOrder> orders = orderRepository.findAll();

        BigDecimal totalRevenue = orders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .map(CateringOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        long pendingOrders = orders.stream()
                .filter(o -> o.getOrderStatus() == OrderStatus.PENDING)
                .count();
        long completedOrders = orders.stream()
                .filter(o -> o.getOrderStatus() == OrderStatus.COMPLETED)
                .count();
        long upcomingEvents = eventRepository
                .findByEventDateGreaterThanEqualOrderByEventDateAsc(LocalDate.now())
                .size();

        return DashboardStatsResponse.builder()
                .totalOrders(orders.size())
                .totalCustomers(customerRepository.count())
                .totalRevenue(totalRevenue)
                .pendingOrders(pendingOrders)
                .completedOrders(completedOrders)
                .upcomingEvents(upcomingEvents)
                .orderStatusStatistics(getOrderStatusStatistics())
                .monthlyRevenue(getMonthlyRevenue())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getRecentOrders() {
        return orderRepository.findTop10ByOrderByCreatedAtDesc().stream()
                .map(orderService::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MonthlyRevenuePoint> getMonthlyRevenue() {
        List<CateringOrder> activeOrders = orderRepository.findAll().stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .toList();

        Map<YearMonth, BigDecimal> revenueByMonth = new TreeMap<>();
        Map<YearMonth, Long> countByMonth = new TreeMap<>();

        for (CateringOrder order : activeOrders) {
            YearMonth ym = YearMonth.from(order.getEventDate());
            revenueByMonth.merge(ym, order.getTotalAmount(), BigDecimal::add);
            countByMonth.merge(ym, 1L, Long::sum);
        }

        List<MonthlyRevenuePoint> result = new ArrayList<>();
        for (Map.Entry<YearMonth, BigDecimal> entry : revenueByMonth.entrySet()) {
            YearMonth ym = entry.getKey();
            result.add(MonthlyRevenuePoint.builder()
                    .period(ym.format(MONTH_FORMAT))
                    .revenue(entry.getValue().setScale(2, RoundingMode.HALF_UP))
                    .orders(countByMonth.getOrDefault(ym, 0L))
                    .build());
        }
        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<PopularFoodResponse> getPopularFoods() {
        List<OrderItem> allItems = orderItemRepository.findAll();
        Map<Long, PopularFoodResponse> map = new HashMap<>();

        for (OrderItem item : allItems) {
            if (item.getOrder() != null && item.getOrder().getOrderStatus() == OrderStatus.CANCELLED) {
                continue;
            }
            Long foodId = item.getFoodItem().getId();
            PopularFoodResponse existing = map.get(foodId);
            if (existing == null) {
                map.put(foodId, PopularFoodResponse.builder()
                        .foodItemId(foodId)
                        .foodName(item.getFoodName())
                        .categoryName(item.getFoodItem().getCategory() != null
                                ? item.getFoodItem().getCategory().getName()
                                : "Uncategorized")
                        .orderCount(1)
                        .totalQuantity(item.getQuantity())
                        .totalRevenue(item.getItemTotal().setScale(2, RoundingMode.HALF_UP))
                        .build());
            } else {
                existing.setOrderCount(existing.getOrderCount() + 1);
                existing.setTotalQuantity(existing.getTotalQuantity() + item.getQuantity());
                existing.setTotalRevenue(existing.getTotalRevenue().add(item.getItemTotal()).setScale(2, RoundingMode.HALF_UP));
            }
        }

        return map.values().stream()
                .sorted(Comparator.comparingLong(PopularFoodResponse::getTotalQuantity).reversed()
                        .thenComparing(PopularFoodResponse::getTotalRevenue, Comparator.reverseOrder()))
                .limit(10)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> getOrderStatusStatistics() {
        Map<String, Long> stats = new LinkedHashMap<>();
        for (OrderStatus status : OrderStatus.values()) {
            stats.put(status.name(), orderRepository.countByOrderStatus(status));
        }
        return stats;
    }
}
