package com.cateringplanner.service;

import com.cateringplanner.dto.OrderItemRequest;
import com.cateringplanner.dto.OrderRequest;
import com.cateringplanner.dto.OrderResponse;
import com.cateringplanner.entity.*;
import com.cateringplanner.exception.InvalidOrderException;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.FoodItemRepository;
import com.cateringplanner.service.impl.OrderServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private CateringOrderRepository orderRepository;
    @Mock
    private CustomerRepository customerRepository;
    @Mock
    private FoodItemRepository foodItemRepository;

    @InjectMocks
    private OrderServiceImpl orderService;

    @Test
    void createOrder_calculatesFoodCostAndTotalFromDatabasePrices() {
        Customer customer = Customer.builder().id(1L).name("Eleanor Vance").build();
        FoodItem biryani = FoodItem.builder()
                .id(1L)
                .foodName("Chicken Biryani")
                .pricePerPerson(new BigDecimal("16.50"))
                .available(true)
                .build();
        FoodItem paneer = FoodItem.builder()
                .id(2L)
                .foodName("Paneer Butter Masala")
                .pricePerPerson(new BigDecimal("14.00"))
                .available(true)
                .build();

        OrderRequest request = OrderRequest.builder()
                .customerId(1L)
                .eventType("Corporate")
                .eventDate(LocalDate.now().plusDays(10))
                .eventLocation("Meridian Skydeck")
                .guestCount(50)
                .additionalCharges(new BigDecimal("250.00"))
                .foodItems(List.of(
                        OrderItemRequest.builder().foodItemId(1L).quantity(1).build(),
                        OrderItemRequest.builder().foodItemId(2L).quantity(1).build()
                ))
                .build();

        when(customerRepository.findById(1L)).thenReturn(Optional.of(customer));
        when(foodItemRepository.findById(1L)).thenReturn(Optional.of(biryani));
        when(foodItemRepository.findById(2L)).thenReturn(Optional.of(paneer));
        when(orderRepository.findByOrderNumber(any())).thenReturn(Optional.empty());
        when(orderRepository.save(any(CateringOrder.class))).thenAnswer(inv -> {
            CateringOrder o = inv.getArgument(0);
            o.setId(100L);
            return o;
        });

        OrderResponse response = orderService.createOrder(request);

        // (16.50 + 14.00) * 50 = 1525.00
        assertEquals(new BigDecimal("1525.00"), response.getFoodCost());
        assertEquals(new BigDecimal("250.00"), response.getAdditionalCharges());
        assertEquals(new BigDecimal("1775.00"), response.getTotalAmount());
        assertEquals(2, response.getFoodItems().size());
        assertEquals(OrderStatus.PENDING, response.getOrderStatus());
        assertEquals(PaymentStatus.PENDING, response.getPaymentStatus());
    }

    @Test
    void createOrder_throwsWhenFoodItemUnavailable() {
        Customer customer = Customer.builder().id(1L).name("Eleanor").build();
        FoodItem unavailable = FoodItem.builder()
                .id(5L)
                .foodName("Seasonal Dish")
                .pricePerPerson(new BigDecimal("10.00"))
                .available(false)
                .build();

        OrderRequest request = OrderRequest.builder()
                .customerId(1L)
                .eventType("Birthday")
                .eventDate(LocalDate.now().plusDays(5))
                .eventLocation("Home")
                .guestCount(20)
                .foodItems(List.of(OrderItemRequest.builder().foodItemId(5L).quantity(1).build()))
                .build();

        when(customerRepository.findById(1L)).thenReturn(Optional.of(customer));
        when(foodItemRepository.findById(5L)).thenReturn(Optional.of(unavailable));

        assertThrows(InvalidOrderException.class, () -> orderService.createOrder(request));
    }
}
