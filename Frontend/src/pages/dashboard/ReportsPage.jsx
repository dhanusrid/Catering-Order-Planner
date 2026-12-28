import React from 'react';
import { BarChart3, Users, Utensils, DollarSign } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import RevenueChart from '../../components/dashboard/RevenueChart';
import { calculateDashboardMetrics } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';

const ReportsPage = () => {
  const { orders, customers, foods } = useOrders();
  const metrics = calculateDashboardMetrics(orders, customers);

  const avgOrderValue = orders.length ? metrics.totalRevenue / orders.length : 0;

  const byEventType = ['Corporate', 'Wedding', 'Birthday', 'Family Function'].map((type) => {
    const matching = orders.filter((o) => o.eventType === type);
    const rev = matching.reduce((s, o) => s + o.totalAmount, 0);
    return { type, count: matching.length, revenue: rev };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
          Analytics &amp; Reports
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Performance breakdown by event category, average order value, and menu utilization.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <DollarSign className="h-5 w-5 text-accent-600" />
          <p className="mt-3 text-xs font-semibold uppercase text-gray-500">Avg. Order Value</p>
          <p className="mt-1 font-serif text-2xl font-bold text-forest-900">
            {formatCurrency(avgOrderValue)}
          </p>
        </div>
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <BarChart3 className="h-5 w-5 text-forest-700" />
          <p className="mt-3 text-xs font-semibold uppercase text-gray-500">Total Revenue</p>
          <p className="mt-1 font-serif text-2xl font-bold text-forest-900">
            {formatCurrency(metrics.totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <Users className="h-5 w-5 text-emerald-700" />
          <p className="mt-3 text-xs font-semibold uppercase text-gray-500">Total Guests Served</p>
          <p className="mt-1 font-serif text-2xl font-bold text-forest-900">
            {orders.reduce((s, o) => s + o.guestCount, 0)}
          </p>
        </div>
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <Utensils className="h-5 w-5 text-amber-600" />
          <p className="mt-3 text-xs font-semibold uppercase text-gray-500">Active Menu Dishes</p>
          <p className="mt-1 font-serif text-2xl font-bold text-forest-900">
            {foods.filter((f) => f.available).length} / {foods.length}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
          <h3 className="font-serif text-lg font-semibold text-forest-800">Revenue by Event Type</h3>
          <div className="mt-5 space-y-4">
            {byEventType.map((row) => (
              <div
                key={row.type}
                className="flex items-center justify-between rounded-xl bg-cream-50 p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-forest-900">{row.type}</p>
                  <p className="text-xs text-gray-500">{row.count} bookings</p>
                </div>
                <span className="font-serif text-base font-bold text-accent-600">
                  {formatCurrency(row.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
