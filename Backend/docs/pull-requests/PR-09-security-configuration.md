# PR #09: Spring Security and CORS Configuration

- **Branch**: `feature/security-configuration`
- **Related Commit**: `3b5f59d` — Configure Spring Security

## Objective
Configure stateless Spring Security, CORS for Vite, and JSON 401/403 handlers.

## Files Changed
- Backend/src/main/java/com/cateringplanner/config/CorsConfig.java
- Backend/src/main/java/com/cateringplanner/security/CustomAccessDeniedHandler.java
- Backend/src/main/java/com/cateringplanner/security/JwtAuthenticationEntryPoint.java
- Backend/src/main/java/com/cateringplanner/security/SecurityConfig.java

## Features Implemented
- Configure Spring Security cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
