# Backend Final Optimization Notes

- `spring.jpa.open-in-view=false` prevents lazy-loading leaks in the web layer.
- Stateless JWT session policy (`SessionCreationPolicy.STATELESS`).
- `BigDecimal` monetary arithmetic with `RoundingMode.HALF_UP`.
- `spring.jpa.hibernate.ddl-auto=validate` matches `Database/` schema.
- Indexed foreign keys, event dates, statuses, and unique business identifiers.
