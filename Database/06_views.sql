-- ============================================================================
-- Catering Order Planner
-- Script 06: Reporting Views
-- Database : catering_order_planner
--
-- Execution Order: 6 of 8
-- Read-only reporting views aligned with Backend Dashboard & Report services.
-- ============================================================================

USE catering_order_planner;

-- ----------------------------------------------------------------------------
-- View 1: vw_order_summary
-- Full order overview joined with customer details and payment totals.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW vw_order_summary AS
SELECT
    o.id                                                       AS order_id,
    o.order_number,
    c.id                                                       AS customer_id,
    c.customer_name,
    c.email                                                    AS customer_email,
    o.event_type,
    o.event_date,
    o.event_location,
    o.guest_count,
    o.food_cost,
    o.additional_charges,
    o.total_amount,
    COALESCE(SUM(CASE
        WHEN p.payment_status IN ('PAID', 'PARTIALLY_PAID')
        THEN p.amount
        ELSE 0.00
    END), 0.00)                                                AS paid_amount,
    GREATEST(
        o.total_amount - COALESCE(SUM(CASE
            WHEN p.payment_status IN ('PAID', 'PARTIALLY_PAID')
            THEN p.amount
            ELSE 0.00
        END), 0.00),
        0.00
    )                                                          AS pending_amount,
    o.order_status,
    o.payment_status,
    o.created_at
FROM catering_orders o
INNER JOIN customers c ON c.id = o.customer_id
LEFT JOIN payments p   ON p.order_id = o.id
GROUP BY
    o.id, o.order_number, c.id, c.customer_name, c.email,
    o.event_type, o.event_date, o.event_location, o.guest_count,
    o.food_cost, o.additional_charges, o.total_amount,
    o.order_status, o.payment_status, o.created_at;

-- ----------------------------------------------------------------------------
-- View 2: vw_popular_food_items
-- Aggregates non-cancelled order items to rank popular dishes.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW vw_popular_food_items AS
SELECT
    f.id                             AS food_item_id,
    f.food_name,
    fc.category_name,
    COUNT(oi.id)                     AS order_count,
    COALESCE(SUM(oi.quantity), 0)    AS total_quantity,
    COALESCE(SUM(oi.subtotal), 0.00) AS total_revenue
FROM food_items f
INNER JOIN food_categories fc ON fc.id = f.category_id
INNER JOIN order_items oi     ON oi.food_item_id = f.id
INNER JOIN catering_orders o  ON o.id = oi.order_id
WHERE o.order_status <> 'CANCELLED'
GROUP BY f.id, f.food_name, fc.category_name;

-- ----------------------------------------------------------------------------
-- View 3: vw_customer_summary
-- Customer order count and total non-cancelled spend (mirrors CustomerServiceImpl).
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW vw_customer_summary AS
SELECT
    c.id                                  AS customer_id,
    c.customer_name,
    c.email,
    c.phone,
    c.customer_type,
    COUNT(o.id)                           AS total_orders,
    COALESCE(SUM(CASE
        WHEN o.order_status <> 'CANCELLED'
        THEN o.total_amount
        ELSE 0.00
    END), 0.00)                           AS total_spent,
    c.created_at
FROM customers c
LEFT JOIN catering_orders o ON o.customer_id = c.id
GROUP BY
    c.id, c.customer_name, c.email, c.phone, c.customer_type, c.created_at;

-- ----------------------------------------------------------------------------
-- View 4: vw_upcoming_events
-- Lists scheduled events from today onwards with linked order details.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW vw_upcoming_events AS
SELECT
    e.id             AS event_id,
    e.event_name,
    e.event_type,
    e.event_date,
    e.event_location,
    e.guest_count,
    e.order_id,
    o.order_number,
    o.order_status,
    e.description
FROM events e
LEFT JOIN catering_orders o ON o.id = e.order_id
WHERE e.event_date >= CURDATE()
ORDER BY e.event_date ASC;
