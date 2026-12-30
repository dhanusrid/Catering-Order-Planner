-- ============================================================================
-- Catering Order Planner
-- Script 07: Triggers
-- Database : catering_order_planner
--
-- Execution Order: 7 of 8
-- Minimal, safe triggers to enforce data integrity at the database level
-- without conflicting with Spring Boot JPA @PrePersist/@PreUpdate hooks.
-- ============================================================================

USE catering_order_planner;

DELIMITER $$

-- ----------------------------------------------------------------------------
-- Trigger 1: trg_order_items_before_insert
-- Ensures subtotal always equals price_per_person * quantity * guest_count,
-- matching OrderServiceImpl.populateOrderItemsAndCalculateCost().
-- ----------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_order_items_before_insert $$
CREATE TRIGGER trg_order_items_before_insert
BEFORE INSERT ON order_items
FOR EACH ROW
BEGIN
    SET NEW.subtotal = ROUND(NEW.price_per_person * NEW.quantity * NEW.guest_count, 2);
END $$

-- ----------------------------------------------------------------------------
-- Trigger 2: trg_order_items_before_update
-- Keeps subtotal accurate if an order item row is updated directly in SQL.
-- ----------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_order_items_before_update $$
CREATE TRIGGER trg_order_items_before_update
BEFORE UPDATE ON order_items
FOR EACH ROW
BEGIN
    SET NEW.subtotal = ROUND(NEW.price_per_person * NEW.quantity * NEW.guest_count, 2);
END $$

DELIMITER ;
