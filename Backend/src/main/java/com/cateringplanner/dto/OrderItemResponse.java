package com.cateringplanner.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemResponse {
    private Long id;
    private Long foodItemId;
    private String foodName;
    private BigDecimal pricePerPerson;
    private Integer quantity;
    private Integer guestCount;
    private BigDecimal itemTotal;
}
