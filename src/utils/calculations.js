export const TAX_RATE = 0.08;
export const SERVICE_FEE_RATE = 0.1;

export const calculateOrderSubtotal = (items = [], guestCount = 1) => {
  const guests = Math.max(1, Number(guestCount) || 1);
  return items.reduce((sum, item) => {
    const price = Number(item.pricePerPerson ?? item.price ?? 0);
    const qty = Number(item.quantity ?? 1);
    return sum + price * qty * guests;
  }, 0);
};

export const calculateOrderBreakdown = (items = [], guestCount = 1, discount = 0) => {
  const subtotal = calculateOrderSubtotal(items, guestCount);
  const serviceFee = subtotal * SERVICE_FEE_RATE;
  const tax = subtotal * TAX_RATE;
  const safeDiscount = Math.min(subtotal, Math.max(0, Number(discount) || 0));
  const total = Math.max(0, subtotal + serviceFee + tax - safeDiscount);

  return {
    subtotal: Number(subtotal.toFixed(2)),
    serviceFee: Number(serviceFee.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    discount: Number(safeDiscount.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
};

export const calculateDashboardMetrics = (orders = [], customers = []) => {
  const totalOrders = orders.length;
  const totalCustomers = customers.length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((acc, o) => acc + (Number(o.totalAmount) || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;

  return {
    totalOrders,
    totalCustomers,
    totalRevenue: Number(totalRevenue.toFixed(2)),
    pendingOrders,
  };
};
