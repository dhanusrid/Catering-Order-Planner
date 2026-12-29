package com.cateringplanner.service;

import com.cateringplanner.dto.OrderRequest;
import com.cateringplanner.dto.OrderResponse;
import com.cateringplanner.entity.OrderStatus;

import java.time.LocalDate;
import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request);
    List<OrderResponse> getAllOrders(String search, OrderStatus status, LocalDate eventDate);
    OrderResponse getOrderById(Long id);
    List<OrderResponse> getOrdersByCustomer(Long customerId);
    OrderResponse updateOrder(Long id, OrderRequest request);
    OrderResponse updateOrderStatus(Long id, OrderStatus status);
    OrderResponse cancelOrder(Long id);
    void deleteOrder(Long id);
}
