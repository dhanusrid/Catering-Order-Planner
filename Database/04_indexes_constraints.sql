-- ============================================================================
-- Catering Order Planner
-- Script 04: Indexes, Unique Constraints, and Business Validation CHECKs
-- Database : catering_order_planner
--
-- Execution Order: 4 of 8
-- Run this script after 03_primary_foreign_keys.sql.
-- ============================================================================

USE catering_order_planner;

-- ----------------------------------------------------------------------------
-- UNIQUE CONSTRAINTS (also serve as unique indexes in MySQL InnoDB)
-- ----------------------------------------------------------------------------
ALTER TABLE users
    ADD CONSTRAINT uk_users_email UNIQUE (email);

ALTER TABLE customers
    ADD CONSTRAINT uk_customers_email UNIQUE (email),
    ADD CONSTRAINT uk_customers_user_id UNIQUE (user_id);

ALTER TABLE food_categories
    ADD CONSTRAINT uk_food_categories_name UNIQUE (category_name);

ALTER TABLE catering_orders
    ADD CONSTRAINT uk_orders_number UNIQUE (order_number);

ALTER TABLE events
    ADD CONSTRAINT uk_events_order_id UNIQUE (order_id);

-- ----------------------------------------------------------------------------
-- SECONDARY INDEXES (matching JPA @Index annotations & query patterns)
-- ----------------------------------------------------------------------------
CREATE INDEX idx_food_items_name       ON food_items (food_name);
CREATE INDEX idx_food_items_category   ON food_items (category_id);
CREATE INDEX idx_food_items_available  ON food_items (available);

CREATE INDEX idx_orders_status         ON catering_orders (order_status);
CREATE INDEX idx_orders_event_date     ON catering_orders (event_date);
CREATE INDEX idx_orders_customer       ON catering_orders (customer_id);
CREATE INDEX idx_orders_created_at     ON catering_orders (created_at);

CREATE INDEX idx_order_items_order     ON order_items (order_id);
CREATE INDEX idx_order_items_food      ON order_items (food_item_id);

CREATE INDEX idx_events_date           ON events (event_date);
CREATE INDEX idx_events_order          ON events (order_id);

CREATE INDEX idx_payments_order        ON payments (order_id);
CREATE INDEX idx_payments_status       ON payments (payment_status);
CREATE INDEX idx_payments_date         ON payments (payment_date);

-- ----------------------------------------------------------------------------
-- BUSINESS VALIDATION CHECK CONSTRAINTS (MySQL 8.0.16+ enforced)
-- Enum values match Java enums in com.cateringplanner.entity exactly.
-- ----------------------------------------------------------------------------
ALTER TABLE users
    ADD CONSTRAINT chk_users_role
        CHECK (role IN ('ADMIN', 'MANAGER', 'CUSTOMER'));

ALTER TABLE food_items
    ADD CONSTRAINT chk_food_items_price
        CHECK (price_per_person > 0);

ALTER TABLE catering_orders
    ADD CONSTRAINT chk_orders_guest_count
        CHECK (guest_count >= 1),
    ADD CONSTRAINT chk_orders_food_cost
        CHECK (food_cost >= 0),
    ADD CONSTRAINT chk_orders_additional_charges
        CHECK (additional_charges >= 0),
    ADD CONSTRAINT chk_orders_total_amount
        CHECK (total_amount >= 0),
    ADD CONSTRAINT chk_orders_status
        CHECK (order_status IN ('PENDING', 'CONFIRMED', 'PREPARING', 'COMPLETED', 'CANCELLED')),
    ADD CONSTRAINT chk_orders_payment_status
        CHECK (payment_status IN ('PENDING', 'PAID', 'PARTIALLY_PAID', 'FAILED', 'REFUNDED'));

ALTER TABLE order_items
    ADD CONSTRAINT chk_order_items_quantity
        CHECK (quantity >= 1),
    ADD CONSTRAINT chk_order_items_price
        CHECK (price_per_person > 0),
    ADD CONSTRAINT chk_order_items_guest_count
        CHECK (guest_count >= 1),
    ADD CONSTRAINT chk_order_items_subtotal
        CHECK (subtotal >= 0);

ALTER TABLE events
    ADD CONSTRAINT chk_events_guest_count
        CHECK (guest_count >= 1);

ALTER TABLE payments
    ADD CONSTRAINT chk_payments_amount
        CHECK (amount > 0),
    ADD CONSTRAINT chk_payments_method
        CHECK (payment_method IN ('CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'BANK_TRANSFER', 'UPI', 'CHEQUE', 'OTHER')),
    ADD CONSTRAINT chk_payments_status
        CHECK (payment_status IN ('PENDING', 'PAID', 'PARTIALLY_PAID', 'FAILED', 'REFUNDED'));
