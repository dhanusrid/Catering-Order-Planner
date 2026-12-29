package com.cateringplanner.service.impl;

import com.cateringplanner.dto.OrderItemRequest;
import com.cateringplanner.dto.OrderItemResponse;
import com.cateringplanner.dto.OrderRequest;
import com.cateringplanner.dto.OrderResponse;
import com.cateringplanner.entity.*;
import com.cateringplanner.exception.InvalidOrderException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.FoodItemRepository;
import com.cateringplanner.service.OrderService;
import com.cateringplanner.util.OrderNumberGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final CateringOrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final FoodItemRepository foodItemRepository;

    @Override
    @Transactional
    public OrderResponse createOrder(OrderRequest request) {
        validateGuestCount(request.getGuestCount());

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", request.getCustomerId()));

        BigDecimal additionalCharges = normalizeMoney(request.getAdditionalCharges());

        CateringOrder order = CateringOrder.builder()
                .orderNumber(generateUniqueOrderNumber())
                .customer(customer)
                .eventType(request.getEventType().trim())
                .eventDate(request.getEventDate())
                .eventLocation(request.getEventLocation().trim())
                .guestCount(request.getGuestCount())
                .specialInstructions(request.getSpecialInstructions())
                .additionalCharges(additionalCharges)
                .paymentStatus(PaymentStatus.PENDING)
                .orderStatus(OrderStatus.PENDING)
                .build();

        BigDecimal foodCost = populateOrderItemsAndCalculateCost(order, request.getFoodItems(), request.getGuestCount());
        order.setFoodCost(foodCost);
        order.setTotalAmount(foodCost.add(additionalCharges).setScale(2, RoundingMode.HALF_UP));

        return toResponse(orderRepository.save(order));
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders(String search, OrderStatus status, LocalDate eventDate) {
        String cleanSearch = (search != null && !search.isBlank()) ? search.trim() : null;
        return orderRepository.findWithFilters(cleanSearch, status, eventDate)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {
        CateringOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", id));
        return toResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByCustomer(Long customerId) {
        if (!customerRepository.existsById(customerId)) {
            throw new ResourceNotFoundException("Customer", "id", customerId);
        }
        return orderRepository.findByCustomerIdOrderByCreatedAtDesc(customerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public OrderResponse updateOrder(Long id, OrderRequest request) {
        CateringOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", id));

        if (order.getOrderStatus() == OrderStatus.CANCELLED || order.getOrderStatus() == OrderStatus.COMPLETED) {
            throw new InvalidOrderException("Cannot modify an order that is " + order.getOrderStatus());
        }

        validateGuestCount(request.getGuestCount());

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", request.getCustomerId()));

        BigDecimal additionalCharges = normalizeMoney(request.getAdditionalCharges());

        order.setCustomer(customer);
        order.setEventType(request.getEventType().trim());
        order.setEventDate(request.getEventDate());
        order.setEventLocation(request.getEventLocation().trim());
        order.setGuestCount(request.getGuestCount());
        order.setSpecialInstructions(request.getSpecialInstructions());
        order.setAdditionalCharges(additionalCharges);

        order.clearOrderItems();
        BigDecimal foodCost = populateOrderItemsAndCalculateCost(order, request.getFoodItems(), request.getGuestCount());
        order.setFoodCost(foodCost);
        order.setTotalAmount(foodCost.add(additionalCharges).setScale(2, RoundingMode.HALF_UP));

        return toResponse(orderRepository.save(order));
    }

    @Override
    @Transactional
    public OrderResponse updateOrderStatus(Long id, OrderStatus status) {
        CateringOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", id));
        order.setOrderStatus(status);
        return toResponse(orderRepository.save(order));
    }

    @Override
    @Transactional
    public OrderResponse cancelOrder(Long id) {
        CateringOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", id));
        if (order.getOrderStatus() == OrderStatus.COMPLETED) {
            throw new InvalidOrderException("Completed orders cannot be cancelled");
        }
        order.setOrderStatus(OrderStatus.CANCELLED);
        return toResponse(orderRepository.save(order));
    }

    @Override
    @Transactional
    public void deleteOrder(Long id) {
        CateringOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CateringOrder", "id", id));
        orderRepository.delete(order);
    }

    /**
     * Always retrieves food prices from the database (never trusts frontend-submitted prices).
     * Item Total = Price Per Person * Quantity * Guest Count
     * Food Cost = Sum of all Item Totals
     */
    private BigDecimal populateOrderItemsAndCalculateCost(CateringOrder order,
                                                          List<OrderItemRequest> itemRequests,
                                                          int guestCount) {
        if (itemRequests == null || itemRequests.isEmpty()) {
            throw new InvalidOrderException("At least one food item must be selected for the order");
        }

        BigDecimal foodCost = BigDecimal.ZERO;
        BigDecimal guests = BigDecimal.valueOf(guestCount);

        for (OrderItemRequest itemReq : itemRequests) {
            FoodItem foodItem = foodItemRepository.findById(itemReq.getFoodItemId())
                    .orElseThrow(() -> new ResourceNotFoundException("FoodItem", "id", itemReq.getFoodItemId()));

            if (!Boolean.TRUE.equals(foodItem.getAvailable())) {
                throw new InvalidOrderException("Food item '" + foodItem.getFoodName() + "' is currently unavailable");
            }

            int quantity = (itemReq.getQuantity() != null && itemReq.getQuantity() >= 1) ? itemReq.getQuantity() : 1;
            BigDecimal pricePerPerson = foodItem.getPricePerPerson().setScale(2, RoundingMode.HALF_UP);
            BigDecimal itemTotal = pricePerPerson
                    .multiply(BigDecimal.valueOf(quantity))
                    .multiply(guests)
                    .setScale(2, RoundingMode.HALF_UP);

            OrderItem orderItem = OrderItem.builder()
                    .foodItem(foodItem)
                    .foodName(foodItem.getFoodName())
                    .pricePerPerson(pricePerPerson)
                    .quantity(quantity)
                    .guestCount(guestCount)
                    .itemTotal(itemTotal)
                    .build();

            order.addOrderItem(orderItem);
            foodCost = foodCost.add(itemTotal);
        }

        return foodCost.setScale(2, RoundingMode.HALF_UP);
    }

    private void validateGuestCount(Integer guestCount) {
        if (guestCount == null || guestCount < 1) {
            throw new InvalidOrderException("Guest count must be at least 1");
        }
    }

    private BigDecimal normalizeMoney(BigDecimal value) {
        if (value == null) {
            return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        }
        if (value.compareTo(BigDecimal.ZERO) < 0) {
            throw new InvalidOrderException("Additional charges cannot be negative");
        }
        return value.setScale(2, RoundingMode.HALF_UP);
    }

    private String generateUniqueOrderNumber() {
        String candidate = OrderNumberGenerator.generate();
        while (orderRepository.findByOrderNumber(candidate).isPresent()) {
            candidate = OrderNumberGenerator.generate();
        }
        return candidate;
    }

    public OrderResponse toResponse(CateringOrder order) {
        List<OrderItemResponse> items = order.getFoodItems().stream()
                .map(item -> OrderItemResponse.builder()
                        .id(item.getId())
                        .foodItemId(item.getFoodItem().getId())
                        .foodName(item.getFoodName())
                        .pricePerPerson(item.getPricePerPerson())
                        .quantity(item.getQuantity())
                        .guestCount(item.getGuestCount())
                        .itemTotal(item.getItemTotal())
                        .build())
                .toList();

        return OrderResponse.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .customerId(order.getCustomer().getId())
                .customerName(order.getCustomer().getName())
                .eventType(order.getEventType())
                .eventDate(order.getEventDate())
                .eventLocation(order.getEventLocation())
                .guestCount(order.getGuestCount())
                .specialInstructions(order.getSpecialInstructions())
                .foodItems(items)
                .foodCost(order.getFoodCost())
                .additionalCharges(order.getAdditionalCharges())
                .totalAmount(order.getTotalAmount())
                .paymentStatus(order.getPaymentStatus())
                .orderStatus(order.getOrderStatus())
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}
