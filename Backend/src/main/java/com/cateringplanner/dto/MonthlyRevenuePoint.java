package com.cateringplanner.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MonthlyRevenuePoint {
    private String period;
    private BigDecimal revenue;
    private long orders;
}
