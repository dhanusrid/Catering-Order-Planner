package com.cateringplanner.dto;

import com.cateringplanner.entity.Role;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserProfileResponse {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private Role role;
    private String title;
    private Boolean active;
    private LocalDateTime createdAt;
}
