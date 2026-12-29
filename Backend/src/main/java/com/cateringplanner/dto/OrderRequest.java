package com.cateringplanner.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderRequest {

    @NotNull(message = "Customer ID is required")
    private Long customerId;

    @NotBlank(message = "Event type is required")
    @Size(max = 80, message = "Event type must be at most 80 characters")
    private String eventType;

    @NotNull(message = "Event date is required")
    private LocalDate eventDate;

    @NotBlank(message = "Event location is required")
    @Size(max = 300, message = "Event location must be at most 300 characters")
    private String eventLocation;

    @NotNull(message = "Guest count is required")
    @Min(value = 1, message = "Guest count must be at least 1")
    private Integer guestCount;

    @Size(max = 1000, message = "Special instructions must be at most 1000 characters")
    private String specialInstructions;

    @NotEmpty(message = "At least one food item must be selected")
    @Valid
    private List<OrderItemRequest> foodItems;

    @DecimalMin(value = "0.00", message = "Additional charges cannot be negative")
    private BigDecimal additionalCharges;
}
