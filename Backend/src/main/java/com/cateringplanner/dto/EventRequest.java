package com.cateringplanner.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventRequest {

    @NotBlank(message = "Event name is required")
    @Size(max = 150, message = "Event name must be at most 150 characters")
    private String eventName;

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

    private Long orderId;

    @Size(max = 1000, message = "Description must be at most 1000 characters")
    private String description;
}
