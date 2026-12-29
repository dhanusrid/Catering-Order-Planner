-- ============================================================================
-- Catering Order Planner
-- Script 03: Primary Keys, AUTO_INCREMENT, and Foreign Keys
-- Database : catering_order_planner
--
-- Execution Order: 3 of 8
-- Run this script immediately after 02_create_tables.sql.
-- ============================================================================

USE catering_order_planner;

-- ----------------------------------------------------------------------------
-- PRIMARY KEYS & AUTO_INCREMENT (matches GenerationType.IDENTITY)
-- ----------------------------------------------------------------------------
ALTER TABLE users
    ADD CONSTRAINT pk_users PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE customers
    ADD CONSTRAINT pk_customers PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE food_categories
    ADD CONSTRAINT pk_food_categories PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE food_items
    ADD CONSTRAINT pk_food_items PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE catering_orders
    ADD CONSTRAINT pk_catering_orders PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE order_items
    ADD CONSTRAINT pk_order_items PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE events
    ADD CONSTRAINT pk_events PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

ALTER TABLE payments
    ADD CONSTRAINT pk_payments PRIMARY KEY (id),
    MODIFY COLUMN id BIGINT NOT NULL AUTO_INCREMENT;

-- ----------------------------------------------------------------------------
-- FOREIGN KEYS & REFERENTIAL INTEGRITY
-- ----------------------------------------------------------------------------

-- customers.user_id -> users.id (Optional 1:1)
-- Deleting a user keeps the historical customer record with user_id = NULL.
ALTER TABLE customers
    ADD CONSTRAINT fk_customers_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE;

-- food_items.category_id -> food_categories.id (Many-to-One)
-- Prevents deleting a category that still contains food items.
ALTER TABLE food_items
    ADD CONSTRAINT fk_food_items_category
        FOREIGN KEY (category_id) REFERENCES food_categories (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

-- catering_orders.customer_id -> customers.id (Many-to-One)
-- Prevents deleting a customer who has catering orders.
ALTER TABLE catering_orders
    ADD CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id) REFERENCES customers (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

-- order_items.order_id -> catering_orders.id (Many-to-One)
-- Deleting an order removes its line items automatically (orphanRemoval = true).
ALTER TABLE order_items
    ADD CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id) REFERENCES catering_orders (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE;

-- order_items.food_item_id -> food_items.id (Many-to-One)
-- Prevents deleting a food item referenced in existing order history.
ALTER TABLE order_items
    ADD CONSTRAINT fk_order_items_food
        FOREIGN KEY (food_item_id) REFERENCES food_items (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

-- events.order_id -> catering_orders.id (Optional 1:1)
-- Deleting an order unlinks the event instead of silently erasing it.
ALTER TABLE events
    ADD CONSTRAINT fk_events_order
        FOREIGN KEY (order_id) REFERENCES catering_orders (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE;

-- payments.order_id -> catering_orders.id (Many-to-One)
-- Prevents accidental deletion of orders that have payment history.
ALTER TABLE payments
    ADD CONSTRAINT fk_payments_order
        FOREIGN KEY (order_id) REFERENCES catering_orders (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;
