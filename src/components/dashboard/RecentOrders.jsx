import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const RecentOrders = ({ orders = [] }) => {
  const recent = orders.slice(0, 5);

  return (
    <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg font-semibold text-forest-800">Recent Catering Orders</h3>
          <p className="text-xs text-gray-500">Latest bookings &amp; kitchen status</p>
        </div>
        <Link
          to="/dashboard/orders"
          className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:text-accent-700"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-cream-200 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="pb-3 pr-4">Order</th>
              <th className="pb-3 pr-4">Client</th>
              <th className="pb-3 pr-4">Event Date</th>
              <th className="pb-3 pr-4">Guests</th>
              <th className="pb-3 pr-4">Total</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {recent.map((order) => (
              <tr key={order.id} className="transition hover:bg-cream-50/70">
                <td className="py-3.5 pr-4 font-semibold text-forest-800">{order.orderNumber}</td>
                <td className="py-3.5 pr-4">
                  <p className="font-medium text-gray-900">{order.customerName}</p>
                  <p className="text-xs text-gray-500">{order.eventType}</p>
                </td>
                <td className="py-3.5 pr-4 text-gray-600">{formatDate(order.eventDate)}</td>
                <td className="py-3.5 pr-4 text-gray-700">{order.guestCount}</td>
                <td className="py-3.5 pr-4 font-semibold text-gray-900">
                  {formatCurrency(order.totalAmount)}
                </td>
                <td className="py-3.5">
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
