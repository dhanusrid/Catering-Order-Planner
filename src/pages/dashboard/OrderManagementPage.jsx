import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import OrderTable from '../../components/orders/OrderTable';
import SearchBar from '../../components/common/SearchBar';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const STATUS_TABS = ['All', 'Pending', 'Confirmed', 'In Preparation', 'Completed', 'Cancelled'];

const OrderManagementPage = () => {
  const { orders, updateOrderStatus, deleteOrder } = useOrders();
  const { user } = useAuth();
  const canManage = user?.role === 'Admin' || user?.role === 'Manager';

  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const visibleOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
      const matchesQuery =
        !q ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.venue.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, statusFilter, search]);

  const handleDelete = (order) => {
    if (window.confirm(`Delete order ${order.orderNumber}?`)) {
      deleteOrder(order.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
            Order Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Track catering bookings, update kitchen status, and review event manifests.
          </p>
        </div>
        <Link to="/dashboard/create-order">
          <Button variant="accent">
            <PlusCircle className="h-4 w-4" />
            Create Order
          </Button>
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-cream-200 bg-white p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                statusFilter === s
                  ? 'bg-forest-700 text-white'
                  : 'bg-cream-100 text-gray-700 hover:bg-cream-200'
              }`}
            >
              {s} ({s === "All" ? orders.length : orders.filter((o) => o.status === s).length})
            </button>
          ))}
        </div>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search order #, client, venue..."
          className="w-full lg:w-72"
        />
      </div>

      <OrderTable
        orders={visibleOrders}
        canManage={canManage}
        onStatusChange={updateOrderStatus}
        onView={setSelectedOrder}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder?.orderNumber || 'Order Details'}
        subtitle={`${selectedOrder?.customerName || ''} · ${selectedOrder?.eventType || ''}`}
      >
        {selectedOrder && (
          <div className="space-y-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream-50 p-4">
              <div>
                <p className="text-xs text-gray-500">Event Date &amp; Venue</p>
                <p className="font-semibold text-forest-900">{formatDate(selectedOrder.eventDate)}</p>
                <p className="text-xs text-gray-600">{selectedOrder.venue}</p>
              </div>
              <div className="text-right">
                <StatusBadge status={selectedOrder.status} />
                <p className="mt-1 text-xs font-medium text-gray-500">
                  {selectedOrder.guestCount} Guests
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Selected Menu Items
              </h4>
              <div className="divide-y divide-cream-100 rounded-xl border border-cream-200">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between px-4 py-2.5">
                    <span>{item.name}</span>
                    <span className="font-semibold text-gray-800">
                      {formatCurrency(item.pricePerPerson)} / guest
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {selectedOrder.notes && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <span className="font-semibold">Kitchen Notes:</span> {selectedOrder.notes}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-cream-200 pt-4">
              <span className="font-medium text-gray-600">Total (incl. tax &amp; service)</span>
              <span className="font-serif text-2xl font-bold text-forest-800">
                {formatCurrency(selectedOrder.totalAmount)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderManagementPage;
