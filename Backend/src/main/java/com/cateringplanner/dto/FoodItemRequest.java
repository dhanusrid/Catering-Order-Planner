package com.cateringplanner.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FoodItemRequest {

    @NotBlank(message = "Food name is required")
    @Size(max = 120, message = "Food name must be at most 120 characters")
    private String foodName;

    @Size(max = 1000, message = "Description must be at most 1000 characters")
    private String description;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotNull(message = "Price per person is required")
    @DecimalMin(value = "0.01", message = "Price per person must be greater than zero")
    @Digits(integer = 8, fraction = 2, message = "Price per person must have at most 2 decimal places")
    private BigDecimal pricePerPerson;

    @Size(max = 500, message = "Image URL must be at most 500 characters")
    private String imageUrl;

    private Boolean available;

    private Boolean isVeg;

    private Boolean popular;
}
