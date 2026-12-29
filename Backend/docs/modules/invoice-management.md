# Invoice Management Spec

Invoice totals and balances are computed dynamically from `catering_orders` and `payments` via `GET /api/payments/order/{orderId}/pending` (`PendingPaymentResponse`).
