# Guest Count Management Spec

Guest counts are validated (`@Min(1)`) on `CateringOrder`, `OrderItem`, and `Event` entities.

- Drives automatic per-person catering cost calculation across all selected dishes.
