# User Management Module

User accounts are persisted in the `users` table (`User` entity) with BCrypt password hashing and role enum (`ADMIN`, `MANAGER`, `CUSTOMER`).

- `GET /api/auth/me` returns the authenticated user profile (`UserProfileResponse`).
- Passwords are never exposed in any DTO response.
