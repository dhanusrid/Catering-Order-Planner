# PR #02: MySQL Database Configuration and Seeding

- **Branch**: `feature/database-configuration`
- **Related Commit**: `102d2f1` — Configure MySQL database connection

## Objective
Add safe placeholder application.example.properties and startup DataInitializer.

## Files Changed
- Backend/src/main/java/com/cateringplanner/config/DataInitializer.java
- Backend/src/main/resources/application.example.properties

## Features Implemented
- Configure MySQL database connection cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
