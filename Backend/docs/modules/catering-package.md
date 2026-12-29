# Catering Package Planning Spec

The current schema models catering packages dynamically via `catering_orders` + `order_items` without modifying `Database/`.

- Backend calculates cost strictly from DB `food_items.price_per_person`.
- Reserved extension contract for a future `catering_packages` table.
