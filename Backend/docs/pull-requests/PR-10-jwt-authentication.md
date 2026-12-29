# PR #10: JWT Authentication and Auth APIs

- **Branch**: `feature/jwt-authentication`
- **Related Commit**: `90f044f` — Implement JWT authentication

## Objective
Implement JWT service, filter, UserDetailsService, AuthService, and AuthController.

## Files Changed
- Backend/src/main/java/com/cateringplanner/controller/AuthController.java
- Backend/src/main/java/com/cateringplanner/security/CustomUserDetailsService.java
- Backend/src/main/java/com/cateringplanner/security/JwtAuthenticationFilter.java
- Backend/src/main/java/com/cateringplanner/security/JwtService.java
- Backend/src/main/java/com/cateringplanner/service/AuthService.java
- Backend/src/main/java/com/cateringplanner/service/impl/AuthServiceImpl.java

## Features Implemented
- Implement JWT authentication cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
