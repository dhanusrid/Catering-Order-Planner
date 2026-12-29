# PR #06: DTO Mapping and Order Number Utility

- **Branch**: `feature/mapper-implementation`
- **Related Commit**: `cb09f98` — Implement DTO mapping

## Objective
Add stateless EntityMapper and OrderNumberGenerator utilities.

## Files Changed
- Backend/src/main/java/com/cateringplanner/util/EntityMapper.java
- Backend/src/main/java/com/cateringplanner/util/OrderNumberGenerator.java

## Features Implemented
- Implement DTO mapping cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
