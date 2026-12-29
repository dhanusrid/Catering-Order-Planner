# Booking Management Spec

Catering event bookings are fulfilled through `CateringOrder` (`catering_orders`) and optional 1:1 `Event` (`events`) records.

- Status lifecycle: `PENDING` -> `CONFIRMED` -> `PREPARING` -> `COMPLETED` / `CANCELLED`.
