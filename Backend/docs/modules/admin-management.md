# Admin Management Module

Role-based administrative capabilities secured with `@PreAuthorize("hasRole('ADMIN')")` and `@PreAuthorize("hasAnyRole('ADMIN','MANAGER')")`.

- Delete operations for customers, categories, food items, orders, and events are restricted to `ADMIN`.
- Dashboard analytics and reports are restricted to `ADMIN` and `MANAGER`.
- Public registration strictly assigns the `CUSTOMER` role.
