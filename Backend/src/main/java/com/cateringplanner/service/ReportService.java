package com.cateringplanner.service;

import com.cateringplanner.dto.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public interface ReportService {
    Map<String, Object> getRevenueReport(LocalDate startDate, LocalDate endDate, String type);
    Map<String, Object> getOrdersReport(LocalDate startDate, LocalDate endDate);
    List<CustomerResponse> getCustomerReport(LocalDate startDate, LocalDate endDate);
    Map<String, Object> getPaymentReport(LocalDate startDate, LocalDate endDate);
    List<PopularFoodResponse> getPopularFoodReport(LocalDate startDate, LocalDate endDate);
    Map<String, Long> getOrderStatusReport(LocalDate startDate, LocalDate endDate);
}
