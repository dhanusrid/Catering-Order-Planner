package com.cateringplanner.dto;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventResponse {
    private Long id;
    private String eventName;
    private String eventType;
    private LocalDate eventDate;
    private String eventLocation;
    private Integer guestCount;
    private Long orderId;
    private String orderNumber;
    private String description;
    private LocalDateTime createdAt;
}
