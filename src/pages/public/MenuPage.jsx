import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { FOOD_FILTER_TABS } from '../../data/mockData';
import FoodCard, { VegBadge } from '../../components/food/FoodCard';
import SearchBar from '../../components/common/SearchBar';
import Button from '../../components/common/Button';
import { formatCurrency } from '../../utils/formatters';

const MenuPage = () => {
  const {
    foods,
    cart,
    cartTotals,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useOrders();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCat = searchParams.get('category') || 'All Foods';
  const [selectedCategory, setSelectedCategory] = useState(
    FOOD_FILTER_TABS.includes(initialCat) ? initialCat : 'All Foods'
  );
  const [search, setSearch] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && FOOD_FILTER_TABS.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All Foods') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredFoods = useMemo(() => {
    const q = search.trim().toLowerCase();
    return foods.filter((item) => {
      let matchesCat = true;
      if (selectedCategory === 'Vegetarian (Veg)') {
        matchesCat = item.isVeg === true;
      } else if (selectedCategory === 'Non-Vegetarian (Non-Veg)') {
        matchesCat = item.isVeg === false;
      } else if (selectedCategory !== 'All Foods') {
        matchesCat = item.category === selectedCategory;
      }

      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchesCat && matchesQuery;
    });
  }, [foods, selectedCategory, search]);

  const handleProceedOrder = () => {
    if (cart.length === 0) return;
    const summaryText = cart
      .map((item) => `${item.name} (${item.quantity} plates)`)
      .join(', ');
    navigate(
      `/contact?dish=${encodeURIComponent(
        `${summaryText} — Total: ${formatCurrency(cartTotals.totalAmount)} (${cartTotals.totalPlates} plates)`
      )}`
    );
  };

  return (
    <div>
      <section className="bg-forest-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-500">
            Authentic Veg &amp; Non-Veg Catering Menu
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Curated Catering Menu ({foods.length} Dishes)
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-cream-200/85 sm:text-base">
            Explore our complete selection of starters, main courses, biryanis, desserts, and
            beverages. Select plate quantities and build your catering order live.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Filters & Search */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-cream-200 bg-white p-4 shadow-soft">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {FOOD_FILTER_TABS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    selectedCategory === cat
                      ? 'bg-forest-700 text-white shadow-sm'
                      : 'bg-cream-100 text-gray-700 hover:bg-cream-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search food by name..."
              className="w-full lg:w-72"
            />
          </div>

          <div className="flex items-center justify-between border-t border-cream-100 pt-2.5 text-xs text-gray-500">
            <span>
<<<<<< feature/nonveg-menu
              Showing <strong className="text-forest-800">{filteredFoods.length}</strong> ({foods.filter((f) => !f.isVeg).length} Non-Veg){' '}
=======
              Showing <strong className="text-forest-800">{filteredFoods.length}</strong> ({foods.filter((f) => f.isVeg).length} Veg){' '}
>>>>>> main
              {filteredFoods.length === 1 ? 'dish' : 'dishes'}
              {selectedCategory !== 'All Foods' ? ` in ${selectedCategory}` : ''}
            </span>
            {cartTotals.totalPlates > 0 && (
              <a
                href="#cart"
                className="font-semibold text-accent-600 hover:text-accent-700 lg:hidden"
              >
                Jump to Cart ({cartTotals.totalPlates} plates)
              </a>
            )}
          </div>
        </div>

        {/* Main Content: Food Grid + Sticky Cart & Order Summary */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {filteredFoods.length === 0 ? (
              <div className="rounded-2xl border border-cream-200 bg-white p-14 text-center shadow-soft">
                <UtensilsCrossed className="mx-auto h-10 w-10 text-gray-300" />
                <p className="mt-3 font-serif text-xl text-gray-700">
                  No dishes match your search.
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Try clearing your search term or switching to All Foods.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setSearch('');
                    handleCategoryChange('All Foods');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {filteredFoods.map((food) => (
                  <FoodCard
                    key={food.id}
                    food={food}
                    isPublic
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Cart & Order Summary */}
          <aside id="cart" className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-cream-200 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between border-b border-cream-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-forest-900">
                      Catering Cart
                    </h2>
                    <p className="text-xs text-gray-500">
                      {cartTotals.totalPlates}{' '}
                      {cartTotals.totalPlates === 1 ? 'plate' : 'plates'} selected
                    </p>
                  </div>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-red-600 hover:text-red-700"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-gray-300" />
                  <p className="mt-3 text-sm font-medium text-gray-600">
                    Your catering cart is empty.
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Choose dishes from the menu and click Add to Cart to calculate your order.
                  </p>
                  <Button variant="outline" size="sm" className="mt-4" onClick={() => handleCategoryChange("Starters")}>
                    Browse Starters
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1 scrollbar-thin">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-xl border border-cream-200 bg-cream-50/70 p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <VegBadge isVeg={item.isVeg} />
                          </div>
                          <p className="mt-1 truncate text-sm font-semibold text-forest-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatCurrency(item.pricePerPerson)} × {item.quantity} ={' '}
                            <strong className="text-forest-800">
                              {formatCurrency(item.pricePerPerson * item.quantity)}
                            </strong>
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-cream-300 bg-white">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                className="px-2 py-1 text-gray-600 hover:text-forest-800"
                                aria-label={`Decrease ${item.name}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[24px] text-center text-xs font-bold text-gray-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                className="px-2 py-1 text-gray-600 hover:text-forest-800"
                                aria-label={`Increase ${item.name}`}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary Breakdown */}
                  <div className="mt-5 space-y-2 border-t border-cream-200 pt-4 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Total Plates</span>
                      <span className="font-semibold text-gray-900">
                        {cartTotals.totalPlates} plates
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Food Subtotal</span>
                      <span>{formatCurrency(cartTotals.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Service &amp; Setup (10%)</span>
                      <span>{formatCurrency(cartTotals.serviceFee)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Tax (8%)</span>
                      <span>{formatCurrency(cartTotals.tax)}</span>
                    </div>
                    <div aria-live="polite" className="flex justify-between border-t border-cream-200 pt-3 font-serif text-xl font-bold text-forest-900">
                      <span>Final Amount</span>
                      <span className="text-accent-600">
                        {formatCurrency(cartTotals.totalAmount)}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="accent"
                    size="lg"
                    className="mt-5 w-full"
                    onClick={handleProceedOrder}
                  >
                    Book Catering Order
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
