package com.cateringplanner.controller;

import com.cateringplanner.dto.DashboardStatsResponse;
import com.cateringplanner.dto.MonthlyRevenuePoint;
import com.cateringplanner.dto.OrderResponse;
import com.cateringplanner.dto.PopularFoodResponse;
import com.cateringplanner.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
@Tag(name = "Dashboard", description = "Protected dashboard metrics and analytics APIs")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    @Operation(summary = "Get aggregated dashboard statistics")
    public ResponseEntity<DashboardStatsResponse> getStats() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    @GetMapping("/recent-orders")
    @Operation(summary = "Get most recent orders")
    public ResponseEntity<List<OrderResponse>> getRecentOrders() {
        return ResponseEntity.ok(dashboardService.getRecentOrders());
    }

    @GetMapping("/revenue")
    @Operation(summary = "Get monthly revenue chart data")
    public ResponseEntity<List<MonthlyRevenuePoint>> getMonthlyRevenue() {
        return ResponseEntity.ok(dashboardService.getMonthlyRevenue());
    }

    @GetMapping("/popular-foods")
    @Operation(summary = "Get top popular food items")
    public ResponseEntity<List<PopularFoodResponse>> getPopularFoods() {
        return ResponseEntity.ok(dashboardService.getPopularFoods());
    }

    @GetMapping("/order-status-stats")
    @Operation(summary = "Get order count statistics grouped by status")
    public ResponseEntity<Map<String, Long>> getOrderStatusStats() {
        return ResponseEntity.ok(dashboardService.getOrderStatusStatistics());
    }
}
