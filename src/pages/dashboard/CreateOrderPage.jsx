import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Plus, Minus } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { calculateOrderBreakdown } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';

const CreateOrderPage = () => {
  const { customers, foods, addOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(
    user?.role === 'Customer' ? user.name : customers[0]?.name || ''
  );
  const [eventType, setEventType] = useState('Corporate');
  const [eventDate, setEventDate] = useState('2027-01-15');
  const [venue, setVenue] = useState('');
  const [guestCount, setGuestCount] = useState(50);
  const [notes, setNotes] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [error, setError] = useState('');

  const availableFoods = useMemo(() => foods.filter((f) => f.available), [foods]);

  const toggleItem = (food) => {
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.foodId === food.id);
      if (exists) {
        return prev.filter((i) => i.foodId !== food.id);
      }
      return [
        ...prev,
        {
          foodId: food.id,
          name: food.name,
          pricePerPerson: food.pricePerPerson,
          quantity: 1,
        },
      ];
    });
    if (error) setError('');
  };

  const breakdown = useMemo(
    () => calculateOrderBreakdown(selectedItems, guestCount),
    [selectedItems, guestCount]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !venue.trim()) {
      setError('Please provide both client name and event venue.');
      return;
    }
    if (selectedItems.length === 0) {
      setError('Please select at least one menu item for your catering order.');
      return;
    }

    addOrder({
      customerId: customers.find((c) => c.name === customerName)?.id || `cust-${Date.now()}`,
      customerName: customerName.trim(),
      eventType,
      eventDate,
      venue: venue.trim(),
      guestCount: Math.max(1, Number(guestCount) || 1),
      items: selectedItems,
      totalAmount: breakdown.total,
      status: 'Pending',
      paymentStatus: 'Unpaid',
      notes: notes.trim(),
    });

    navigate('/dashboard/orders');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
          Create Catering Order
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Build an itemized catering proposal with automatic per-guest pricing.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Event Details */}
          <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft space-y-4">
            <h2 className="font-serif text-lg font-semibold text-forest-800">Event Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Client / Host Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Client name"
                required
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Event Type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-forest-700 focus:outline-none"
                >
                  <option value="Corporate">Corporate</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Family Function">Family Function</option>
                </select>
              </div>
              <Input
                label="Event Date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                required
              />
              <Input
                label="Guest Count"
                type="number"
                min="10"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                required
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-gray-500">Quick guest presets:</span>
              {[25, 50, 100, 150].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setGuestCount(preset)}
                  className="rounded-lg border border-cream-300 bg-cream-50 px-2.5 py-1 text-xs font-semibold text-forest-800 hover:bg-cream-200"
                >
                  {preset} guests
                </button>
              ))}
            </div>

            <Input
              label="Venue Address"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="e.g., Meridian Tower Skydeck, San Francisco"
              required
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Dietary &amp; Setup Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Allergens, buffet setup time, linen preferences..."
                className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
              />
            </div>
          </div>

          {/* Menu Selection */}
          <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
            <h2 className="mb-4 font-serif text-lg font-semibold text-forest-800">
              Select Menu Dishes
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {availableFoods.map((food) => {
                const isSelected = selectedItems.some((i) => i.foodId === food.id);
                return (
                  <button
                    key={food.id}
                    type="button"
                    onClick={() => toggleItem(food)}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-forest-700 bg-forest-50/70 ring-1 ring-forest-700'
                        : 'border-cream-200 hover:border-cream-300 hover:bg-cream-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-forest-900">{food.name}</p>
                      <p className="text-xs text-gray-500">
                        {food.category} · {formatCurrency(food.pricePerPerson)} / guest
                      </p>
                    </div>
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        isSelected ? 'bg-forest-700 text-white' : 'bg-cream-200 text-gray-600'
                      }`}
                    >
                      {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
            <h3 className="font-serif text-xl font-bold text-forest-900">Order Summary</h3>
            <p className="mt-1 text-xs text-gray-500">
              Calculated for {guestCount || 1} guests
            </p>

            <div className="mt-5 space-y-2.5 border-b border-cream-200 pb-4 text-sm">
              {selectedItems.length === 0 ? (
                <p className="text-xs text-gray-400">No dishes selected yet.</p>
              ) : (
                selectedItems.map((item) => (
                  <div key={item.foodId} className="flex items-center justify-between gap-2">
                    <span className="truncate text-gray-700">{item.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleItem({ id: item.foodId })}
                      className="text-gray-400 hover:text-red-600"
                      title="Remove"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Menu Subtotal</span>
                <span>{formatCurrency(breakdown.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Service &amp; Setup (10%)</span>
                <span>{formatCurrency(breakdown.serviceFee)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax (8%)</span>
                <span>{formatCurrency(breakdown.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-cream-200 pt-3 font-serif text-xl font-bold text-forest-900">
                <span>Total</span>
                <span className="text-accent-600">{formatCurrency(breakdown.total)}</span>
              </div>
            </div>

            <Button type="submit" variant="accent" size="lg" className="mt-6 w-full">
              Confirm Catering Order
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateOrderPage;
