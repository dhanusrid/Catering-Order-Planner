# Entity-Relationship (ER) Diagram — Catering Order Planner

Derived directly from the 8 JPA entities in `Backend/src/main/java/com/cateringplanner/entity/`.

```mermaid
erDiagram
    users ||--o| customers : "links optionally (1:1)"
    customers ||--o{ catering_orders : "places (1:N)"
    food_categories ||--o{ food_items : "groups (1:N)"
    catering_orders ||--|{ order_items : "contains (1:N)"
    food_items ||--o{ order_items : "referenced in (1:N)"
    catering_orders ||--o| events : "schedules optionally (1:1)"
    catering_orders ||--o{ payments : "records (1:N)"

    users {
        BIGINT id PK
        VARCHAR_100 full_name
        VARCHAR_150 email UK
        VARCHAR_255 password
        VARCHAR_30 phone
        VARCHAR_20 role
        VARCHAR_100 title
        BOOLEAN enabled
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    customers {
        BIGINT id PK
        BIGINT user_id FK, UK
        VARCHAR_120 customer_name
        VARCHAR_150 email UK
        VARCHAR_30 phone
        VARCHAR_300 address
        VARCHAR_40 customer_type
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    food_categories {
        BIGINT id PK
        VARCHAR_80 category_name UK
        VARCHAR_500 description
        VARCHAR_500 image_url
        DATETIME_6 created_at
    }

    food_items {
        BIGINT id PK
        BIGINT category_id FK
        VARCHAR_120 food_name
        VARCHAR_1000 description
        DECIMAL_12_2 price_per_person
        VARCHAR_500 image_url
        BOOLEAN available
        BOOLEAN is_veg
        BOOLEAN popular
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    catering_orders {
        BIGINT id PK
        VARCHAR_40 order_number UK
        BIGINT customer_id FK
        VARCHAR_80 event_type
        DATE event_date
        VARCHAR_300 event_location
        INT guest_count
        VARCHAR_1000 special_instructions
        DECIMAL_12_2 food_cost
        DECIMAL_12_2 additional_charges
        DECIMAL_12_2 total_amount
        VARCHAR_25 payment_status
        VARCHAR_25 order_status
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    order_items {
        BIGINT id PK
        BIGINT order_id FK
        BIGINT food_item_id FK
        VARCHAR_120 food_name_snapshot
        DECIMAL_12_2 price_per_person
        INT quantity
        INT guest_count
        DECIMAL_12_2 subtotal
    }

    events {
        BIGINT id PK
        VARCHAR_150 event_name
        VARCHAR_80 event_type
        DATE event_date
        VARCHAR_300 event_location
        INT guest_count
        BIGINT order_id FK, UK
        VARCHAR_1000 description
        DATETIME_6 created_at
    }

    payments {
        BIGINT id PK
        BIGINT order_id FK
        DECIMAL_12_2 amount
        VARCHAR_30 payment_method
        VARCHAR_25 payment_status
        VARCHAR_100 transaction_reference
        DATETIME_6 payment_date
        DATETIME_6 created_at
    }
```

## Cardinality & Referential Integrity Summary

| Parent Table | Child Table | Relationship | Foreign Key | ON DELETE | ON UPDATE |
|---|---|---|---|---|---|
| `users` | `customers` | Optional 1:1 | `customers.user_id` (UNIQUE, NULLable) | `SET NULL` | `CASCADE` |
| `food_categories` | `food_items` | 1:N | `food_items.category_id` | `RESTRICT` | `CASCADE` |
| `customers` | `catering_orders` | 1:N | `catering_orders.customer_id` | `RESTRICT` | `CASCADE` |
| `catering_orders` | `order_items` | 1:N | `order_items.order_id` | `CASCADE` | `CASCADE` |
| `food_items` | `order_items` | 1:N | `order_items.food_item_id` | `RESTRICT` | `CASCADE` |
| `catering_orders` | `events` | Optional 1:1 | `events.order_id` (UNIQUE, NULLable) | `SET NULL` | `CASCADE` |
| `catering_orders` | `payments` | 1:N | `payments.order_id` | `RESTRICT` | `CASCADE` |
