import React from 'react';
import { CreditCard, CheckCircle2, Clock } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const PaymentPage = () => {
  const { orders, updateOrderPayment } = useOrders();
  const { user } = useAuth();
  const canManage = user?.role === 'Admin' || user?.role === 'Manager';

  const paidTotal = orders
    .filter((o) => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const outstandingTotal = orders
    .filter((o) => o.paymentStatus !== 'Paid' && o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
          Payments &amp; Invoices
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor collected deposits, paid invoices, and outstanding event balances.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-gray-500">Collected</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-forest-900">
            {formatCurrency(paidTotal)}
          </p>
        </div>
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-gray-500">Outstanding</span>
            <Clock className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-accent-600">
            {formatCurrency(outstandingTotal)}
          </p>
        </div>
        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-gray-500">Invoices</span>
            <CreditCard className="h-5 w-5 text-forest-700" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold text-gray-900">{orders.length}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-cream-200 bg-cream-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-3.5">Invoice / Order</th>
                <th className="px-5 py-3.5">Client</th>
                <th className="px-5 py-3.5">Event Date</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Payment Status</th>
                {canManage && <th className="px-5 py-3.5 text-right">Update</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-cream-50/70">
                  <td className="px-5 py-4 font-semibold text-forest-800">{o.orderNumber}</td>
                  <td className="px-5 py-4 text-gray-900">{o.customerName}</td>
                  <td className="px-5 py-4 text-gray-600">{formatDate(o.eventDate)}</td>
                  <td className="px-5 py-4 font-semibold text-gray-900">
                    {formatCurrency(o.totalAmount)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={o.paymentStatus} />
                  </td>
                  {canManage && (
                    <td className="px-5 py-4 text-right">
                      <select
                        value={o.paymentStatus}
                        onChange={(e) => updateOrderPayment(o.id, e.target.value)}
                        className="rounded-lg border border-cream-300 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700"
                      >
                        <option value="Paid">Paid</option>
                        <option value="Partial">Partial</option>
                        <option value="Unpaid">Unpaid</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
