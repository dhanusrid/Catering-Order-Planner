package com.cateringplanner.service;

import com.cateringplanner.dto.AuthResponse;
import com.cateringplanner.dto.LoginRequest;
import com.cateringplanner.dto.RegisterRequest;
import com.cateringplanner.entity.Customer;
import com.cateringplanner.entity.Role;
import com.cateringplanner.entity.User;
import com.cateringplanner.exception.DuplicateEmailException;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.UserRepository;
import com.cateringplanner.security.CustomUserDetailsService;
import com.cateringplanner.security.JwtService;
import com.cateringplanner.service.impl.AuthServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    private static final String TEST_SECRET = "test-secret-key-for-auth-service-unit-tests-at-least-256-bits-long";

    @Mock
    private UserRepository userRepository;
    @Mock
    private CustomerRepository customerRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private AuthenticationManager authenticationManager;

    private JwtService jwtService;
    private AuthServiceImpl authService;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService(TEST_SECRET, 3600000L);
        CustomUserDetailsService userDetailsService = new CustomUserDetailsService(userRepository);
        authService = new AuthServiceImpl(
                userRepository,
                customerRepository,
                passwordEncoder,
                jwtService,
                authenticationManager,
                userDetailsService
        );
    }

    @Test
    void register_assignsCustomerRoleAndEncodesPassword() {
        RegisterRequest request = RegisterRequest.builder()
                .name("Jane Doe")
                .email("jane@example.com")
                .password("Secret123")
                .phone("555-0100")
                .address("123 Main St")
                .build();

        User savedUser = User.builder()
                .id(1L)
                .name("Jane Doe")
                .email("jane@example.com")
                .password("$2a$10$encoded")
                .role(Role.CUSTOMER)
                .active(true)
                .build();

        UserDetails expectedDetails = org.springframework.security.core.userdetails.User
                .withUsername("jane@example.com")
                .password("$2a$10$encoded")
                .authorities("ROLE_CUSTOMER")
                .build();

        when(userRepository.existsByEmailIgnoreCase("jane@example.com")).thenReturn(false);
        when(passwordEncoder.encode("Secret123")).thenReturn("$2a$10$encoded");
        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(customerRepository.existsByEmailIgnoreCase("jane@example.com")).thenReturn(false);
        when(customerRepository.save(any(Customer.class))).thenAnswer(inv -> inv.getArgument(0));
        when(userRepository.findByEmailIgnoreCase("jane@example.com")).thenReturn(Optional.of(savedUser));

        AuthResponse response = authService.register(request);

        assertNotNull(response);
        assertNotNull(response.getToken());
        assertTrue(jwtService.isTokenValid(response.getToken(), expectedDetails));
        assertEquals(Role.CUSTOMER, response.getUser().getRole());
        verify(passwordEncoder).encode("Secret123");
        verify(userRepository).save(argThat(u -> u.getRole() == Role.CUSTOMER));
    }

    @Test
    void register_throwsOnDuplicateEmail() {
        RegisterRequest request = RegisterRequest.builder()
                .name("Jane Doe")
                .email("existing@example.com")
                .password("Secret123")
                .build();

        when(userRepository.existsByEmailIgnoreCase("existing@example.com")).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> authService.register(request));
        verify(userRepository, never()).save(any());
    }

    @Test
    void login_returnsTokenForValidCredentials() {
        LoginRequest request = LoginRequest.builder()
                .email("admin@catering.com")
                .password("Admin123")
                .build();

        User user = User.builder()
                .id(1L)
                .name("Admin")
                .email("admin@catering.com")
                .password("hashed")
                .role(Role.ADMIN)
                .active(true)
                .build();

        UserDetails expectedDetails = org.springframework.security.core.userdetails.User
                .withUsername("admin@catering.com")
                .password("hashed")
                .authorities("ROLE_ADMIN")
                .build();

        when(userRepository.findByEmailIgnoreCase("admin@catering.com")).thenReturn(Optional.of(user));

        AuthResponse response = authService.login(request);

        assertNotNull(response.getToken());
        assertTrue(jwtService.isTokenValid(response.getToken(), expectedDetails));
        assertEquals(Role.ADMIN, response.getUser().getRole());
    }
}
