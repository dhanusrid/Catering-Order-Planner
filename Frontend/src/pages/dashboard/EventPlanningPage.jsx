import React from 'react';
import { Calendar, Users, MapPin, ClipboardCheck } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import OrderCard from '../../components/orders/OrderCard';
import { formatDate } from '../../utils/formatters';

const EventPlanningPage = () => {
  const { orders } = useOrders();
  const activeEvents = orders.filter((o) => o.status !== 'Cancelled');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
          Event Planning Timeline
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Coordinate venue logistics, guest counts, and culinary dispatch schedules.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {activeEvents.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>

      <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
        <h2 className="font-serif text-lg font-semibold text-forest-800">
          Dispatch Readiness Checklist
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Calendar, label: 'Confirm 72h Headcount', value: `${activeEvents.length} Events` },
            { icon: MapPin, label: 'Venue Load-In Verified', value: '100% Mapped' },
            { icon: Users, label: 'Total Upcoming Guests', value: `${activeEvents.reduce((s, o) => s + o.guestCount, 0)}` },
            { icon: ClipboardCheck, label: 'Allergen Labels Ready', value: 'Active' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-xl border border-cream-200 bg-cream-50 p-4">
                <Icon className="h-5 w-5 text-forest-700" />
                <p className="mt-2 text-xs text-gray-500">{item.label}</p>
                <p className="mt-0.5 font-serif text-lg font-bold text-forest-900">{item.value}</p>
              </div>
            );
          })}
        </div>
        {activeEvents[0] && (
          <p className="mt-4 text-xs text-gray-500">
            Next dispatch: <span className="font-semibold text-forest-800">{activeEvents[0].customerName}</span> on{' '}
            {formatDate(activeEvents[0].eventDate)}.
          </p>
        )}
      </div>
    </div>
  );
};

export default EventPlanningPage;
