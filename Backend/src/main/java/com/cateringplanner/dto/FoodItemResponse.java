package com.cateringplanner.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FoodItemResponse {
    private Long id;
    private String foodName;
    private String description;
    private Long categoryId;
    private String categoryName;
    private BigDecimal pricePerPerson;
    private String imageUrl;
    private Boolean available;
    private Boolean isVeg;
    private Boolean popular;
    private LocalDateTime createdAt;
}
