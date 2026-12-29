package com.cateringplanner.service;

import com.cateringplanner.dto.DashboardStatsResponse;
import com.cateringplanner.dto.MonthlyRevenuePoint;
import com.cateringplanner.dto.OrderResponse;
import com.cateringplanner.dto.PopularFoodResponse;

import java.util.List;
import java.util.Map;

public interface DashboardService {
    DashboardStatsResponse getStats();
    List<OrderResponse> getRecentOrders();
    List<MonthlyRevenuePoint> getMonthlyRevenue();
    List<PopularFoodResponse> getPopularFoods();
    Map<String, Long> getOrderStatusStatistics();
}
