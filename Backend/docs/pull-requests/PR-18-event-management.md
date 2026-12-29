# PR #18: Event Planning CRUD APIs

- **Branch**: `feature/event-management`
- **Related Commit**: `aca1fb0` — Implement event APIs

## Objective
Implement EventService, implementation, and EventController with upcoming filter.

## Files Changed
- Backend/src/main/java/com/cateringplanner/controller/EventController.java
- Backend/src/main/java/com/cateringplanner/service/EventService.java
- Backend/src/main/java/com/cateringplanner/service/impl/EventServiceImpl.java

## Features Implemented
- Implement event APIs cleanly inside `Backend/` without modifying `Frontend/` or `Database/`.

## Testing Performed
- Verified via `mvn clean test` and `mvn clean package` on final branch.
- Local only (no GitHub push performed).
