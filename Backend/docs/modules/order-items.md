# Order Items Management

Persisted in `order_items` (`OrderItem` entity) with `food_name_snapshot`, `price_per_person`, `quantity`, `guest_count`, and `subtotal`.

- Subtotal is calculated in `OrderServiceImpl` using `BigDecimal` and enforced by MySQL triggers.
