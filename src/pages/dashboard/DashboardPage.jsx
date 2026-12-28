import React from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Users,
  DollarSign,
  Clock,
  Calendar,
  MapPin,
  PlusCircle,
  Utensils,
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { calculateDashboardMetrics } from '../../utils/calculations';
import { formatCurrency, formatDate } from '../../utils/formatters';
import StatsCard from '../../components/dashboard/StatsCard';
import RevenueChart from '../../components/dashboard/RevenueChart';
import RecentOrders from '../../components/dashboard/RecentOrders';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';

const DashboardPage = () => {
  const { orders, customers, foods } = useOrders();
  const { user } = useAuth();

  const metrics = calculateDashboardMetrics(orders, customers);
  const popularFoods = foods.filter((f) => f.popular).slice(0, 4);
  const upcomingEvents = orders
    .filter((o) => o.status !== 'Cancelled' && o.status !== 'Completed')
    .slice(0, 4);

  const statusCounts = ['Pending', 'Confirmed', 'In Preparation', 'Completed', 'Cancelled'].map(
    (status) => ({
      status,
      count: orders.filter((o) => o.status === status).length,
    })
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
            {user?.role} Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Real-time overview of catering orders, revenue, upcoming events, and culinary demand.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link to="/dashboard/foods">
            <Button variant="outline">
              <Utensils className="h-4 w-4" />
              Manage Menu
            </Button>
          </Link>
          <Link to="/dashboard/create-order">
          <Button variant="accent">
            <PlusCircle className="h-4 w-4" />
            New Catering Order
          </Button>
        </Link>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Orders"
          value={metrics.totalOrders}
          trend="+14%"
          subtitle="this month"
          icon={ClipboardList}
          accent="forest"
        />
        <StatsCard
          title="Total Customers"
          value={metrics.totalCustomers}
          trend="+8%"
          subtitle="active accounts"
          icon={Users}
          accent="emerald"
        />
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(metrics.totalRevenue)}
          trend="+24.6%"
          subtitle="confirmed bookings"
          icon={DollarSign}
          accent="orange"
        />
        <StatsCard
          title="Pending Orders"
          value={metrics.pendingOrders}
          subtitle="awaiting confirmation"
          icon={Clock}
          accent="amber"
        />
      </div>

      {/* Chart + Order Status Overview */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
          <h3 className="font-serif text-lg font-semibold text-forest-800">
            Order Status Overview
          </h3>
          <p className="text-xs text-gray-500">Distribution across fulfillment stages</p>

          <div className="mt-5 space-y-3.5">
            {statusCounts.map((item) => {
              const pct = orders.length ? Math.round((item.count / orders.length) * 100) : 0;
              return (
                <div key={item.status} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <StatusBadge status={item.status} />
                    <span className="font-semibold text-gray-700">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-cream-100">
                    <div
                      className="h-full rounded-full bg-forest-700 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <RecentOrders orders={orders} />

      {/* Upcoming Events + Popular Food Items */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-forest-800">Upcoming Events</h3>
              <p className="text-xs text-gray-500">Next scheduled catering dispatches</p>
            </div>
            <Link
              to="/dashboard/events"
              className="text-xs font-semibold text-accent-600 hover:text-accent-700"
            >
              Event Planner
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-cream-200 bg-cream-50/70 p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-forest-900">
                    {ev.customerName} · {ev.eventType}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-accent-600" />
                      {formatDate(ev.eventDate)}
                    </span>
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-3.5 w-3.5 text-forest-700" />
                      {ev.venue}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="block text-xs font-bold text-forest-800">
                    {ev.guestCount} guests
                  </span>
                  <StatusBadge status={ev.status} className="mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-forest-800">
                Popular Food Items
              </h3>
              <p className="text-xs text-gray-500">Most requested dishes across events</p>
            </div>
            <Link
              to="/dashboard/foods"
              className="text-xs font-semibold text-accent-600 hover:text-accent-700"
            >
              Manage Menu
            </Link>
          </div>

          <div className="space-y-3">
            {popularFoods.map((food) => (
              <div
                key={food.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-cream-200 p-3 transition hover:bg-cream-50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {food.image ? (
                    <img
                      src={food.image}
                      alt={food.name}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream-200 text-gray-500">
                      <Utensils className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-gray-900">{food.name}</p>
                    <p className="text-xs text-gray-500">{food.category}</p>
                  </div>
                </div>
                <span className="shrink-0 font-serif text-base font-bold text-accent-600">
                  {formatCurrency(food.pricePerPerson)}
                  <span className="block text-right font-sans text-[10px] font-normal text-gray-400">
                    / guest
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
