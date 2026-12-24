import React from 'react';
import { Calendar, Users, MapPin } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const OrderCard = ({ order, onSelect }) => {
  return (
    <div
      onClick={() => onSelect?.(order)}
      className="cursor-pointer rounded-2xl border border-cream-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-forest-600/30 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-600">
            {order.orderNumber}
          </span>
          <h4 className="mt-0.5 font-serif text-lg font-semibold text-forest-900">
            {order.customerName}
          </h4>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mt-4 space-y-2 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-forest-700" />
          <span>{formatDate(order.eventDate)} · {order.eventType}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 text-forest-700" />
          <span>{order.guestCount} Guests</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-forest-700" />
          <span className="truncate">{order.venue}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-cream-100 pt-3">
        <StatusBadge status={order.paymentStatus} />
        <span className="font-serif text-base font-bold text-forest-800">
          {formatCurrency(order.totalAmount)}
        </span>
      </div>
    </div>
  );
};

export default OrderCard;
