package com.cateringplanner.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsResponse {
    private long totalOrders;
    private long totalCustomers;
    private BigDecimal totalRevenue;
    private long pendingOrders;
    private long completedOrders;
    private long upcomingEvents;
    private Map<String, Long> orderStatusStatistics;
    private List<MonthlyRevenuePoint> monthlyRevenue;
}
