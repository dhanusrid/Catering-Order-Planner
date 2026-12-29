# Catering Order Planner — Backend REST API

Production-style Java 21 / Spring Boot 3.x REST API backend for the **Catering Order Planner** application.

## Technology Stack

- Java 21
- Spring Boot 3.4.5
- Maven
- Spring Web
- Spring Data JPA / Hibernate
- Spring Security + JWT (JJWT 0.12.6)
- MySQL 8
- Bean Validation
- Lombok
- Spring Boot DevTools
- Springdoc OpenAPI / Swagger UI
- JUnit 5 + Mockito + H2 (for tests)

## Project Structure

```
Backend/
├── src/main/java/com/cateringplanner/
│   ├── config/          # CORS, OpenAPI, DataInitializer
│   ├── controller/      # REST API controllers
│   ├── dto/             # Request/Response DTOs with Bean Validation
│   ├── entity/          # JPA entities and domain enums
│   ├── exception/       # Custom exceptions and GlobalExceptionHandler
│   ├── repository/      # Spring Data JPA repositories
│   ├── security/        # JWT service, filters, Spring Security config
│   ├── service/         # Service interfaces
│   ├── service/impl/    # Service implementations
│   ├── util/            # Helper utilities
│   └── CateringPlannerApplication.java
├── src/main/resources/
│   └── application.properties
├── src/test/
└── pom.xml
```

## Database Setup (MySQL 8)

1. Ensure MySQL 8 is running on `localhost:3306`.
2. The database `catering_planner_db` is created automatically on startup (`createDatabaseIfNotExist=true`), or create it manually:
   ```sql
   CREATE DATABASE IF NOT EXISTS catering_planner_db;
   ```
3. Configure environment variables (optional for local defaults):
   ```powershell
   $env:DB_USERNAME="root"
   $env:DB_PASSWORD="your_mysql_password"
   $env:JWT_SECRET="your-super-secret-jwt-key-minimum-32-characters-long"
   ```

## Running the Backend

```powershell
cd Backend
mvn spring-boot:run
```

Server starts at: `http://localhost:8080`
Base API URL: `http://localhost:8080/api`
Swagger UI: `http://localhost:8080/swagger-ui.html`
OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Running Tests

```powershell
cd Backend
mvn clean test
```

Tests run against an in-memory H2 database using the `test` profile so they require no running MySQL instance.

## Seeded Accounts (when `SEED_ENABLED=true` and database is empty)

| Role | Email | Password |
|---|---|---|
| ADMIN | `admin@catering.com` | `Admin123` |
| MANAGER | `manager@catering.com` | `Manager123` |
| CUSTOMER | `customer@catering.com` | `Customer123` |

> Public registration (`POST /api/auth/register`) **always** assigns the `CUSTOMER` role.

## API Endpoints Overview

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new customer
- `POST /api/auth/login` — Login and receive JWT token
- `GET /api/auth/me` — Get current authenticated user profile

### Customers (`/api/customers`)
- `GET /api/customers?search=...` — List/search customers
- `POST /api/customers` — Create customer
- `GET /api/customers/{id}` — Get customer by ID
- `PUT /api/customers/{id}` — Update customer
- `DELETE /api/customers/{id}` — Delete customer (ADMIN)

### Categories (`/api/categories`)
- `GET /api/categories` — List all categories (public)
- `GET /api/categories/{id}` — Get category by ID (public)
- `POST /api/categories` — Create category
- `PUT /api/categories/{id}` — Update category
- `DELETE /api/categories/{id}` — Delete category (ADMIN)

### Foods (`/api/foods`)
- `GET /api/foods?search=...&categoryId=...&available=...&isVeg=...` — List/filter food items (public)
- `GET /api/foods/{id}` — Get food item by ID (public)
- `POST /api/foods` — Create food item
- `PUT /api/foods/{id}` — Update food item
- `PATCH /api/foods/{id}/availability` — Toggle availability
- `DELETE /api/foods/{id}` — Delete food item (ADMIN)

### Orders (`/api/orders`)
- `GET /api/orders?search=...&status=...&eventDate=YYYY-MM-DD` — List/filter orders
- `POST /api/orders` — Create order (prices loaded from DB, total calculated on backend)
- `GET /api/orders/{id}` — Get order by ID
- `GET /api/orders/customer/{customerId}` — Orders for a customer
- `PUT /api/orders/{id}` — Update order
- `PATCH /api/orders/{id}/status` — Update order status
- `PATCH /api/orders/{id}/cancel` — Cancel order
- `DELETE /api/orders/{id}` — Delete order (ADMIN)

### Events (`/api/events`)
- `GET /api/events?date=YYYY-MM-DD` — List/filter events
- `GET /api/events/upcoming` — Upcoming events
- `POST /api/events` — Create event
- `GET /api/events/{id}` — Get event by ID
- `PUT /api/events/{id}` — Update event
- `DELETE /api/events/{id}` — Delete event (ADMIN)

### Payments (`/api/payments`)
- `GET /api/payments` — List all payments
- `GET /api/payments/history` — Payment history
- `POST /api/payments` — Record payment
- `GET /api/payments/{id}` — Get payment by ID
- `GET /api/payments/order/{orderId}` — Payments for an order
- `GET /api/payments/order/{orderId}/pending` — Calculate pending balance
- `PATCH /api/payments/{id}/status` — Update payment status

### Dashboard (`/api/dashboard`) — ADMIN / MANAGER
- `GET /api/dashboard/stats`
- `GET /api/dashboard/recent-orders`
- `GET /api/dashboard/revenue`
- `GET /api/dashboard/popular-foods`
- `GET /api/dashboard/order-status-stats`

### Reports (`/api/reports`) — ADMIN / MANAGER
- `GET /api/reports/revenue?startDate=...&endDate=...&type=daily|monthly`
- `GET /api/reports/orders?startDate=...&endDate=...`
- `GET /api/reports/customers?startDate=...&endDate=...`
- `GET /api/reports/payments?startDate=...&endDate=...`
- `GET /api/reports/popular-foods?startDate=...&endDate=...`
- `GET /api/reports/order-status?startDate=...&endDate=...`

## Sample Requests & Responses

### Login (`POST /api/auth/login`)
Request:
```json
{
  "email": "admin@catering.com",
  "password": "Admin123"
}
```
Response (`200 OK`):
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "tokenType": "Bearer",
  "user": {
    "id": 1,
    "name": "Avery Sterling",
    "email": "admin@catering.com",
    "phone": "+1 (415) 555-0101",
    "role": "ADMIN",
    "title": "Executive Operations Director",
    "active": true
  }
}
```

### Create Order (`POST /api/orders`)
Request:
```json
{
  "customerId": 1,
  "eventType": "Corporate",
  "eventDate": "2027-01-15",
  "eventLocation": "Meridian Tower Skydeck, SF",
  "guestCount": 50,
  "specialInstructions": "Separate Veg and Non-Veg counters",
  "additionalCharges": 250.00,
  "foodItems": [
    { "foodItemId": 6, "quantity": 1 },
    { "foodItemId": 8, "quantity": 1 }
  ]
}
```
Response (`201 Created`):
```json
{
  "id": 1,
  "orderNumber": "COP-2026-4821",
  "customerId": 1,
  "customerName": "Eleanor Vance",
  "eventType": "Corporate",
  "eventDate": "2027-01-15",
  "eventLocation": "Meridian Tower Skydeck, SF",
  "guestCount": 50,
  "foodItems": [
    {
      "id": 1,
      "foodItemId": 6,
      "foodName": "Chicken Biryani",
      "pricePerPerson": 16.50,
      "quantity": 1,
      "guestCount": 50,
      "itemTotal": 825.00
    },
    {
      "id": 2,
      "foodItemId": 8,
      "foodName": "Paneer Butter Masala",
      "pricePerPerson": 14.00,
      "quantity": 1,
      "guestCount": 50,
      "itemTotal": 700.00
    }
  ],
  "foodCost": 1525.00,
  "additionalCharges": 250.00,
  "totalAmount": 1775.00,
  "paymentStatus": "PENDING",
  "orderStatus": "PENDING"
}
```

## Frontend Integration Note

The existing React frontend (`Frontend/`) is untouched. When connecting it to this backend:
- Set `VITE_API_BASE_URL=http://localhost:8080/api` in `Frontend/.env`.
- CORS is pre-configured to allow `http://localhost:5173`.
