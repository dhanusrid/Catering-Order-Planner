# PR #08: Request Validation Constants

- **Branch**: `feature/validation`
- **Related Commit**: `4665b80` — Implement request validation

## Objective
Add shared Bean Validation constants and constraints metadata.

## Files Changed
- Backend/src/main/java/com/cateringplanner/util/ValidationConstants.java

## Features Implemented
- Implement request validation cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
