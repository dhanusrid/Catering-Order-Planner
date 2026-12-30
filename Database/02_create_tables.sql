-- ============================================================================
-- Catering Order Planner
-- Script 02: Create Tables
-- Database : catering_order_planner
-- Engine   : InnoDB | Charset: utf8mb4 | Collation: utf8mb4_unicode_ci
--
-- Execution Order: 2 of 8
-- Derived strictly from existing Spring Boot JPA entities in Backend/:
--   1. User           -> users
--   2. Customer       -> customers
--   3. FoodCategory   -> food_categories
--   4. FoodItem       -> food_items
--   5. CateringOrder  -> catering_orders
--   6. OrderItem      -> order_items
--   7. Event          -> events
--   8. Payment        -> payments
--
-- Primary keys, AUTO_INCREMENT, and foreign keys are added in:
--   03_primary_foreign_keys.sql
-- Unique constraints, CHECK constraints, and secondary indexes are added in:
--   04_indexes_constraints.sql
-- ============================================================================

USE catering_order_planner;

-- 1. users (com.cateringplanner.entity.User)
CREATE TABLE IF NOT EXISTS users (
    id          BIGINT          NOT NULL,
    full_name   VARCHAR(100)    NOT NULL,
    email       VARCHAR(150)    NOT NULL,
    password    VARCHAR(255)    NOT NULL,
    phone       VARCHAR(30)     NULL,
    role        VARCHAR(20)     NOT NULL,
    title       VARCHAR(100)    NULL,
    enabled     BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at  DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at  DATETIME(6)     NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. customers (com.cateringplanner.entity.Customer)
CREATE TABLE IF NOT EXISTS customers (
    id             BIGINT          NOT NULL,
    user_id        BIGINT          NULL,
    customer_name  VARCHAR(120)    NOT NULL,
    email          VARCHAR(150)    NOT NULL,
    phone          VARCHAR(30)     NOT NULL,
    address        VARCHAR(300)    NOT NULL,
    customer_type  VARCHAR(40)     NULL DEFAULT 'Private',
    created_at     DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at     DATETIME(6)     NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. food_categories (com.cateringplanner.entity.FoodCategory)
CREATE TABLE IF NOT EXISTS food_categories (
    id             BIGINT          NOT NULL,
    category_name  VARCHAR(80)     NOT NULL,
    description    VARCHAR(500)    NULL,
    image_url      VARCHAR(500)    NULL,
    created_at     DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. food_items (com.cateringplanner.entity.FoodItem)
CREATE TABLE IF NOT EXISTS food_items (
    id                BIGINT          NOT NULL,
    category_id       BIGINT          NOT NULL,
    food_name         VARCHAR(120)    NOT NULL,
    description       VARCHAR(1000)   NULL,
    price_per_person  DECIMAL(12,2)   NOT NULL,
    image_url         VARCHAR(500)    NULL,
    available         BOOLEAN         NOT NULL DEFAULT TRUE,
    is_veg            BOOLEAN         NOT NULL DEFAULT TRUE,
    popular           BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at        DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at        DATETIME(6)     NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. catering_orders (com.cateringplanner.entity.CateringOrder)
CREATE TABLE IF NOT EXISTS catering_orders (
    id                    BIGINT          NOT NULL,
    order_number          VARCHAR(40)     NOT NULL,
    customer_id           BIGINT          NOT NULL,
    event_type            VARCHAR(80)     NOT NULL,
    event_date            DATE            NOT NULL,
    event_location        VARCHAR(300)    NOT NULL,
    guest_count           INT             NOT NULL,
    special_instructions  VARCHAR(1000)   NULL,
    food_cost             DECIMAL(12,2)   NOT NULL,
    additional_charges    DECIMAL(12,2)   NOT NULL DEFAULT 0.00,
    total_amount          DECIMAL(12,2)   NOT NULL,
    payment_status        VARCHAR(25)     NOT NULL DEFAULT 'PENDING',
    order_status          VARCHAR(25)     NOT NULL DEFAULT 'PENDING',
    created_at            DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at            DATETIME(6)     NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. order_items (com.cateringplanner.entity.OrderItem)
CREATE TABLE IF NOT EXISTS order_items (
    id                  BIGINT          NOT NULL,
    order_id            BIGINT          NOT NULL,
    food_item_id        BIGINT          NOT NULL,
    food_name_snapshot  VARCHAR(120)    NOT NULL,
    price_per_person    DECIMAL(12,2)   NOT NULL,
    quantity            INT             NOT NULL DEFAULT 1,
    guest_count         INT             NOT NULL,
    subtotal            DECIMAL(12,2)   NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. events (com.cateringplanner.entity.Event)
CREATE TABLE IF NOT EXISTS events (
    id              BIGINT          NOT NULL,
    event_name      VARCHAR(150)    NOT NULL,
    event_type      VARCHAR(80)     NOT NULL,
    event_date      DATE            NOT NULL,
    event_location  VARCHAR(300)    NOT NULL,
    guest_count     INT             NOT NULL,
    order_id        BIGINT          NULL,
    description     VARCHAR(1000)   NULL,
    created_at      DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. payments (com.cateringplanner.entity.Payment)
CREATE TABLE IF NOT EXISTS payments (
    id                     BIGINT          NOT NULL,
    order_id               BIGINT          NOT NULL,
    amount                 DECIMAL(12,2)   NOT NULL,
    payment_method         VARCHAR(30)     NOT NULL,
    payment_status         VARCHAR(25)     NOT NULL DEFAULT 'PENDING',
    transaction_reference  VARCHAR(100)    NULL,
    payment_date           DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    created_at             DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
