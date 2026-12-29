-- ============================================================================
-- Catering Order Planner
-- Script 08: Essential Reference Data ONLY
-- Database : catering_order_planner
--
-- Execution Order: 8 of 8
-- IMPORTANT:
--   - Inserts ONLY essential lookup/reference data (food_categories).
--   - Does NOT insert fake customers, orders, payments, or transactions.
--   - Does NOT insert default admin credentials or passwords.
-- ============================================================================

USE catering_order_planner;

INSERT IGNORE INTO food_categories (category_name, description) VALUES
    ('Breakfast', 'Morning tiffins, dosas, idlis, and breakfast catering items.'),
    ('Lunch',     'Midday meals, biryanis, fried rice, and vegetarian lunch spreads.'),
    ('Dinner',    'Evening curries, dum biryanis, breads, and banquet main courses.'),
    ('Snacks',    'Savory starters, tikkas, and tea-time catering bites.'),
    ('Desserts',  'Traditional Indian sweets, pastries, and frozen desserts.'),
    ('Beverages', 'Fresh juices, lassi, masala chai, and chilled refreshments.');
