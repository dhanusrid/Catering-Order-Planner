import React, { useState } from 'react';
import { Edit2, Trash2, Eye, Utensils, Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatters';

export const VegBadge = ({ isVeg }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
      isVeg
        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
        : 'border-red-200 bg-red-50 text-red-700'
    }`}
  >
    <span
      className={`flex h-3 w-3 items-center justify-center rounded-[3px] border ${
        isVeg ? 'border-emerald-600' : 'border-red-600'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-red-600'}`}
      />
    </span>
    {isVeg ? 'Veg' : 'Non-Veg'}
  </span>
);

const FoodCard = ({
  food,
  onEdit,
  onDelete,
  onView,
  isPublic = false,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    if (!food.available) return;
    onAddToCart?.(food, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl bg-cream-200">
        {food.image && !imgError ? (
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-400">
            <Utensils className="h-10 w-10" />
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-forest-900/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {food.category}
          </span>
          {food.popular && (
            <span className="rounded-full bg-accent-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
              Popular
            </span>
          )}
        </div>

        {!isPublic && (
          <div className="absolute right-3 top-3">
            <StatusBadge status={food.available ? 'Available' : 'Unavailable'} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <VegBadge isVeg={food.isVeg !== false} />
          <span className="font-serif text-lg font-bold text-accent-600">
            {formatCurrency(food.pricePerPerson)}
            <span className="ml-1 font-sans text-[11px] font-medium text-gray-400">
              / plate
            </span>
          </span>
        </div>

        <h3 className="font-serif text-lg font-bold leading-snug text-forest-900">
          {food.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-600">
          {food.description}
        </p>

        {food.dietary?.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {food.dietary.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-cream-100 px-2 py-0.5 text-[10px] font-medium text-forest-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 border-t border-cream-100 pt-3.5">
          {isPublic ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center rounded-xl border border-cream-300 bg-cream-50">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2.5 py-2 text-gray-600 transition hover:text-forest-800"
                  aria-label={`Decrease quantity of ${food.name}`}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[28px] text-center text-xs font-bold text-forest-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-2.5 py-2 text-gray-600 transition hover:text-forest-800"
                  aria-label={`Increase quantity of ${food.name}`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={!food.available}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold text-white transition ${
                  added
                    ? 'bg-emerald-600'
                    : 'bg-forest-700 hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-50'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    {food.available ? (quantity > 1 ? `Add (${formatCurrency(food.pricePerPerson * quantity)})` : 'Add to Cart') : 'Unavailable'}
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="flex w-full items-center justify-end gap-1.5">
              {onView && (
                <button
                  type="button"
                  onClick={() => onView(food)}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-cream-100 hover:text-forest-700"
                  title="View details"
                >
                  <Eye className="h-4 w-4" />
                </button>
              )}
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(food)}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-forest-50 hover:text-forest-700"
                  title="Edit food item"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(food)}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                  title="Delete food item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
