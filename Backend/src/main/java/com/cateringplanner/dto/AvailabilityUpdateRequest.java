package com.cateringplanner.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AvailabilityUpdateRequest {
    @NotNull(message = "Availability flag is required")
    private Boolean available;
}
