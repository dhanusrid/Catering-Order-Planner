package com.cateringplanner.service.impl;

import com.cateringplanner.dto.CustomerResponse;
import com.cateringplanner.dto.MonthlyRevenuePoint;
import com.cateringplanner.dto.PopularFoodResponse;
import com.cateringplanner.entity.*;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.PaymentRepository;
import com.cateringplanner.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private static final DateTimeFormatter MONTH_FORMAT = DateTimeFormatter.ofPattern("MMM yyyy");

    private final CateringOrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final PaymentRepository paymentRepository;
    private final CustomerServiceImpl customerService;

    @Override
    @Transactional(readOnly = true)
    public Map<String, Object> getRevenueReport(LocalDate startDate, LocalDate endDate, String type) {
        List<CateringOrder> orders = filterOrdersByDate(startDate, endDate).stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .toList();

        BigDecimal totalRevenue = orders.stream()
                .map(CateringOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        boolean daily = "daily".equalsIgnoreCase(type);
        Map<String, BigDecimal> revenueSeries = new LinkedHashMap<>();
        Map<String, Long> countSeries = new LinkedHashMap<>();

        if (daily) {
            Map<LocalDate, BigDecimal> byDay = new TreeMap<>();
            Map<LocalDate, Long> dayCount = new TreeMap<>();
            for (CateringOrder o : orders) {
                byDay.merge(o.getEventDate(), o.getTotalAmount(), BigDecimal::add);
                dayCount.merge(o.getEventDate(), 1L, Long::sum);
            }
            for (Map.Entry<LocalDate, BigDecimal> e : byDay.entrySet()) {
                String key = e.getKey().toString();
                revenueSeries.put(key, e.getValue().setScale(2, RoundingMode.HALF_UP));
                countSeries.put(key, dayCount.getOrDefault(e.getKey(), 0L));
            }
        } else {
            Map<YearMonth, BigDecimal> byMonth = new TreeMap<>();
            Map<YearMonth, Long> monthCount = new TreeMap<>();
            for (CateringOrder o : orders) {
                YearMonth ym = YearMonth.from(o.getEventDate());
                byMonth.merge(ym, o.getTotalAmount(), BigDecimal::add);
                monthCount.merge(ym, 1L, Long::sum);
            }
            for (Map.Entry<YearMonth, BigDecimal> e : byMonth.entrySet()) {
                String key = e.getKey().format(MONTH_FORMAT);
                revenueSeries.put(key, e.getValue().setScale(2, RoundingMode.HALF_UP));
                countSeries.put(key, monthCount.getOrDefault(e.getKey(), 0L));
            }
        }

        List<MonthlyRevenuePoint> breakdown = revenueSeries.entrySet().stream()
                .map(e -> MonthlyRevenuePoint.builder()
                        .period(e.getKey())
                        .revenue(e.getValue())
                        .orders(countSeries.getOrDefault(e.getKey(), 0L))
                        .build())
                .toList();

        Map<String, Object> report = new LinkedHashMap<>();
        report.put("reportType", daily ? "DAILY" : "MONTHLY");
        report.put("startDate", startDate);
        report.put("endDate", endDate);
        report.put("totalOrders", orders.size());
        report.put("totalRevenue", totalRevenue);
        report.put("breakdown", breakdown);
        return report;
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Object> getOrdersReport(LocalDate startDate, LocalDate endDate) {
        List<CateringOrder> orders = filterOrdersByDate(startDate, endDate);
        Map<String, Long> byStatus = new LinkedHashMap<>();
        for (OrderStatus status : OrderStatus.values()) {
            byStatus.put(status.name(), orders.stream().filter(o -> o.getOrderStatus() == status).count());
        }

        BigDecimal totalValue = orders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .map(CateringOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        Map<String, Object> report = new LinkedHashMap<>();
        report.put("startDate", startDate);
        report.put("endDate", endDate);
        report.put("totalOrders", orders.size());
        report.put("totalOrderValue", totalValue);
        report.put("statusBreakdown", byStatus);
        return report;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CustomerResponse> getCustomerReport(LocalDate startDate, LocalDate endDate) {
        return customerRepository.findAll().stream()
                .filter(c -> {
                    LocalDate created = c.getCreatedAt().toLocalDate();
                    boolean afterStart = startDate == null || !created.isBefore(startDate);
                    boolean beforeEnd = endDate == null || !created.isAfter(endDate);
                    return afterStart && beforeEnd;
                })
                .map(customerService::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Object> getPaymentReport(LocalDate startDate, LocalDate endDate) {
        List<Payment> payments;
        if (startDate != null && endDate != null) {
            LocalDateTime start = startDate.atStartOfDay();
            LocalDateTime end = endDate.atTime(LocalTime.MAX);
            payments = paymentRepository.findByPaymentDateBetweenOrderByPaymentDateDesc(start, end);
        } else {
            payments = paymentRepository.findAllByOrderByPaymentDateDesc().stream()
                    .filter(p -> {
                        LocalDate pd = p.getPaymentDate().toLocalDate();
                        boolean afterStart = startDate == null || !pd.isBefore(startDate);
                        boolean beforeEnd = endDate == null || !pd.isAfter(endDate);
                        return afterStart && beforeEnd;
                    })
                    .toList();
        }

        BigDecimal totalCollected = payments.stream()
                .filter(p -> p.getPaymentStatus() == PaymentStatus.PAID || p.getPaymentStatus() == PaymentStatus.PARTIALLY_PAID)
                .map(Payment::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal totalRefunded = payments.stream()
                .filter(p -> p.getPaymentStatus() == PaymentStatus.REFUNDED)
                .map(Payment::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        Map<String, Long> byStatus = new LinkedHashMap<>();
        for (PaymentStatus ps : PaymentStatus.values()) {
            byStatus.put(ps.name(), payments.stream().filter(p -> p.getPaymentStatus() == ps).count());
        }

        Map<String, Object> report = new LinkedHashMap<>();
        report.put("startDate", startDate);
        report.put("endDate", endDate);
        report.put("totalTransactions", payments.size());
        report.put("totalCollected", totalCollected);
        report.put("totalRefunded", totalRefunded);
        report.put("statusBreakdown", byStatus);
        return report;
    }

    @Override
    @Transactional(readOnly = true)
    public List<PopularFoodResponse> getPopularFoodReport(LocalDate startDate, LocalDate endDate) {
        List<CateringOrder> orders = filterOrdersByDate(startDate, endDate).stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .toList();

        Map<Long, PopularFoodResponse> map = new HashMap<>();
        for (CateringOrder order : orders) {
            for (OrderItem item : order.getFoodItems()) {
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
        }

        return map.values().stream()
                .sorted(Comparator.comparingLong(PopularFoodResponse::getTotalQuantity).reversed())
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> getOrderStatusReport(LocalDate startDate, LocalDate endDate) {
        List<CateringOrder> orders = filterOrdersByDate(startDate, endDate);
        Map<String, Long> stats = new LinkedHashMap<>();
        for (OrderStatus status : OrderStatus.values()) {
            stats.put(status.name(), orders.stream().filter(o -> o.getOrderStatus() == status).count());
        }
        return stats;
    }

    private List<CateringOrder> filterOrdersByDate(LocalDate startDate, LocalDate endDate) {
        if (startDate != null && endDate != null) {
            return orderRepository.findByEventDateBetween(startDate, endDate);
        }
        return orderRepository.findAll().stream()
                .filter(o -> {
                    boolean afterStart = startDate == null || !o.getEventDate().isBefore(startDate);
                    boolean beforeEnd = endDate == null || !o.getEventDate().isAfter(endDate);
                    return afterStart && beforeEnd;
                })
                .toList();
    }
}
