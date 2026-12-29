# PR #33: Swagger OpenAPI 3 Documentation

- **Branch**: `feature/api-documentation`
- **Related Commit**: `92b959e` — Add API documentation

## Objective
Add OpenApiConfig with JWT bearer security scheme and API docs spec.

## Files Changed
- Backend/docs/modules/api-documentation.md
- Backend/src/main/java/com/cateringplanner/config/OpenApiConfig.java

## Features Implemented
- Add API documentation cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
