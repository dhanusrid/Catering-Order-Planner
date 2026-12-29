package com.cateringplanner.service;

import com.cateringplanner.dto.CustomerRequest;
import com.cateringplanner.dto.CustomerResponse;
import com.cateringplanner.entity.Customer;
import com.cateringplanner.exception.DuplicateEmailException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.service.impl.CustomerServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

    @Mock
    private CustomerRepository customerRepository;
    @Mock
    private CateringOrderRepository orderRepository;

    @InjectMocks
    private CustomerServiceImpl customerService;

    @Test
    void createCustomer_succeeds() {
        CustomerRequest req = CustomerRequest.builder()
                .name("Eleanor Vance")
                .email("eleanor@meridian.co")
                .phone("415-890-2314")
                .address("450 Montgomery St")
                .type("Corporate")
                .build();

        Customer saved = Customer.builder()
                .id(1L)
                .name("Eleanor Vance")
                .email("eleanor@meridian.co")
                .phone("415-890-2314")
                .address("450 Montgomery St")
                .type("Corporate")
                .build();

        when(customerRepository.existsByEmailIgnoreCase("eleanor@meridian.co")).thenReturn(false);
        when(customerRepository.save(any(Customer.class))).thenReturn(saved);
        when(orderRepository.findByCustomerIdOrderByCreatedAtDesc(1L)).thenReturn(List.of());

        CustomerResponse resp = customerService.createCustomer(req);

        assertEquals(1L, resp.getId());
        assertEquals("eleanor@meridian.co", resp.getEmail());
        assertEquals(0L, resp.getTotalOrders());
    }

    @Test
    void createCustomer_throwsOnDuplicateEmail() {
        CustomerRequest req = CustomerRequest.builder()
                .name("Dup")
                .email("dup@test.com")
                .phone("555")
                .address("Addr")
                .build();

        when(customerRepository.existsByEmailIgnoreCase("dup@test.com")).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> customerService.createCustomer(req));
    }

    @Test
    void getCustomerById_throwsWhenNotFound() {
        when(customerRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> customerService.getCustomerById(99L));
    }

    @Test
    void deleteCustomer_succeedsWhenNoOrders() {
        Customer c = Customer.builder().id(1L).name("Test").email("t@t.com").build();
        when(customerRepository.findById(1L)).thenReturn(Optional.of(c));
        when(orderRepository.existsByCustomerId(1L)).thenReturn(false);

        customerService.deleteCustomer(1L);
        verify(customerRepository).delete(c);
    }
}
