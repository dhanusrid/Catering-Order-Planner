# Search, Filtering & Query Support

Implemented JPQL filters across repositories:

- Customers: `GET /api/customers?search=...`
- Foods: `GET /api/foods?search=...&categoryId=...&available=...&isVeg=...`
- Orders: `GET /api/orders?search=...&status=...&eventDate=YYYY-MM-DD`
- Events: `GET /api/events?date=YYYY-MM-DD`
- Reports: `startDate` and `endDate` date-range filtering.
