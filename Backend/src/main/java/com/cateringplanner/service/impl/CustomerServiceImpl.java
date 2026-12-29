package com.cateringplanner.service.impl;

import com.cateringplanner.dto.CustomerRequest;
import com.cateringplanner.dto.CustomerResponse;
import com.cateringplanner.entity.CateringOrder;
import com.cateringplanner.entity.Customer;
import com.cateringplanner.entity.OrderStatus;
import com.cateringplanner.exception.DuplicateEmailException;
import com.cateringplanner.exception.DuplicateResourceException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.CateringOrderRepository;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;
    private final CateringOrderRepository orderRepository;

    @Override
    @Transactional
    public CustomerResponse createCustomer(CustomerRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (customerRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException("Customer with email '" + normalizedEmail + "' already exists");
        }

        Customer customer = Customer.builder()
                .name(request.getName().trim())
                .email(normalizedEmail)
                .phone(request.getPhone().trim())
                .address(request.getAddress().trim())
                .type(request.getType() != null && !request.getType().isBlank() ? request.getType().trim() : "Private")
                .build();

        return toResponse(customerRepository.save(customer));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CustomerResponse> getAllCustomers(String search) {
        List<Customer> customers = (search != null && !search.isBlank())
                ? customerRepository.searchCustomers(search.trim())
                : customerRepository.findAll();
        return customers.stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public CustomerResponse getCustomerById(Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", id));
        return toResponse(customer);
    }

    @Override
    @Transactional
    public CustomerResponse updateCustomer(Long id, CustomerRequest request) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", id));

        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (customerRepository.existsByEmailIgnoreCaseAndIdNot(normalizedEmail, id)) {
            throw new DuplicateEmailException("Another customer with email '" + normalizedEmail + "' already exists");
        }

        customer.setName(request.getName().trim());
        customer.setEmail(normalizedEmail);
        customer.setPhone(request.getPhone().trim());
        customer.setAddress(request.getAddress().trim());
        if (request.getType() != null && !request.getType().isBlank()) {
            customer.setType(request.getType().trim());
        }

        return toResponse(customerRepository.save(customer));
    }

    @Override
    @Transactional
    public void deleteCustomer(Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", id));
        if (orderRepository.existsByCustomerId(id)) {
            throw new DuplicateResourceException("Cannot delete customer with existing catering orders");
        }
        customerRepository.delete(customer);
    }

    public CustomerResponse toResponse(Customer customer) {
        List<CateringOrder> orders = orderRepository.findByCustomerIdOrderByCreatedAtDesc(customer.getId());
        BigDecimal totalSpent = orders.stream()
                .filter(o -> o.getOrderStatus() != OrderStatus.CANCELLED)
                .map(CateringOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        return CustomerResponse.builder()
                .id(customer.getId())
                .name(customer.getName())
                .email(customer.getEmail())
                .phone(customer.getPhone())
                .address(customer.getAddress())
                .type(customer.getType())
                .totalOrders((long) orders.size())
                .totalSpent(totalSpent)
                .createdAt(customer.getCreatedAt())
                .build();
    }
}
