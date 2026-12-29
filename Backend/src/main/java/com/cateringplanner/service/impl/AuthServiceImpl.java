package com.cateringplanner.service.impl;

import com.cateringplanner.dto.*;
import com.cateringplanner.entity.Customer;
import com.cateringplanner.entity.Role;
import com.cateringplanner.entity.User;
import com.cateringplanner.exception.DuplicateEmailException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.CustomerRepository;
import com.cateringplanner.repository.UserRepository;
import com.cateringplanner.security.CustomUserDetailsService;
import com.cateringplanner.security.JwtService;
import com.cateringplanner.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException("An account with email '" + normalizedEmail + "' already exists");
        }

        // Public registration MUST always assign CUSTOMER role (never ADMIN/MANAGER)
        User user = User.builder()
                .name(request.getName().trim())
                .email(normalizedEmail)
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone() != null ? request.getPhone().trim() : null)
                .role(Role.CUSTOMER)
                .title("Client Account")
                .active(true)
                .build();

        User savedUser = userRepository.save(user);

        // Link or create a Customer record for the newly registered user
        if (!customerRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            Customer customer = Customer.builder()
                    .name(savedUser.getName())
                    .email(savedUser.getEmail())
                    .phone(savedUser.getPhone() != null && !savedUser.getPhone().isBlank() ? savedUser.getPhone() : "N/A")
                    .address(request.getAddress() != null && !request.getAddress().isBlank() ? request.getAddress().trim() : "N/A")
                    .type("Private")
                    .user(savedUser)
                    .build();
            customerRepository.save(customer);
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(savedUser.getEmail());
        String token = jwtService.generateToken(userDetails, savedUser.getRole().name(), savedUser.getId());

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .user(toProfileResponse(savedUser))
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, request.getPassword())
        );

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", normalizedEmail));

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtService.generateToken(userDetails, user.getRole().name(), user.getId());

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .user(toProfileResponse(user))
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileResponse getCurrentUser(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        return toProfileResponse(user);
    }

    private UserProfileResponse toProfileResponse(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .title(user.getTitle())
                .active(user.getActive())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
