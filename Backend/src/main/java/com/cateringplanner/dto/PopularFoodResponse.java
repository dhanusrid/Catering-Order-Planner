package com.cateringplanner.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PopularFoodResponse {
    private Long foodItemId;
    private String foodName;
    private String categoryName;
    private long orderCount;
    private long totalQuantity;
    private BigDecimal totalRevenue;
}
