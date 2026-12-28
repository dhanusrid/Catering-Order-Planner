import React from 'react';
import { Eye, Trash2 } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'In Preparation', 'Completed', 'Cancelled'];

const OrderTable = ({ orders = [], onStatusChange, onView, onDelete, canManage = false }) => {
  if (orders.length === 0) {
    return (
      <div className="rounded-2xl border border-cream-200 bg-white p-12 text-center shadow-soft">
        <p className="font-serif text-lg text-gray-600">No catering orders match your filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-cream-200 bg-cream-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-5 py-3.5">Order ID</th>
              <th className="px-5 py-3.5">Client &amp; Event</th>
              <th className="px-5 py-3.5">Date &amp; Venue</th>
              <th className="px-5 py-3.5">Guests</th>
              <th className="px-5 py-3.5">Total</th>
              <th className="px-5 py-3.5">Payment</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {orders.map((order) => (
              <tr key={order.id} className="transition hover:bg-cream-50/70">
                <td className="px-5 py-4 font-semibold text-forest-800">{order.orderNumber}</td>
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-900">{order.customerName}</p>
                  <p className="text-xs text-gray-500">{order.eventType}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="text-gray-800">{formatDate(order.eventDate)}</p>
                  <p className="max-w-[180px] truncate text-xs text-gray-500">{order.venue}</p>
                </td>
                <td className="px-5 py-4 font-medium text-gray-700">{order.guestCount}</td>
                <td className="px-5 py-4 font-semibold text-gray-900">
                  {formatCurrency(order.totalAmount)}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={order.paymentStatus} />
                </td>
                <td className="px-5 py-4">
                  {canManage && onStatusChange ? (
                    <select
                      value={order.status}
                      onChange={(e) => onStatusChange(order.id, e.target.value)}
                      className="rounded-lg border border-cream-300 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 focus:border-forest-700 focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <StatusBadge status={order.status} />
                  )}
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    {onView && (
                      <button
                        type="button"
                        onClick={() => onView(order)}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-cream-200 hover:text-forest-800"
                        title="View order details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    )}
                    {canManage && onDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(order)}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                        title="Delete order"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
