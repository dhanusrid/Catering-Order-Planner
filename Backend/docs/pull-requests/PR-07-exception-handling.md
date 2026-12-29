# PR #07: Global Exception Handling

- **Branch**: `feature/exception-handling`
- **Related Commit**: `5bd1dd9` — Add global exception handling

## Objective
Implement custom exceptions and RestControllerAdvice GlobalExceptionHandler.

## Files Changed
- Backend/src/main/java/com/cateringplanner/exception/DuplicateEmailException.java
- Backend/src/main/java/com/cateringplanner/exception/DuplicateResourceException.java
- Backend/src/main/java/com/cateringplanner/exception/GlobalExceptionHandler.java
- Backend/src/main/java/com/cateringplanner/exception/InvalidJwtException.java
- Backend/src/main/java/com/cateringplanner/exception/InvalidOrderException.java
- Backend/src/main/java/com/cateringplanner/exception/ResourceNotFoundException.java

## Features Implemented
- Add global exception handling cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
