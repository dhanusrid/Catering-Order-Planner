import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { FOOD_FILTER_TABS } from '../../data/mockData';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import FoodCard from '../../components/food/FoodCard';
import FoodForm from '../../components/food/FoodForm';
import { formatCurrency } from '../../utils/formatters';

const FoodManagementPage = () => {
  const { foods, addFood, updateFood, deleteFood } = useOrders();

  const [categoryFilter, setCategoryFilter] = useState('All Foods');
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [viewingFood, setViewingFood] = useState(null);

  const filteredFoods = useMemo(() => {
    const q = search.trim().toLowerCase();
    return foods.filter((f) => {
      let matchesCat = true;
      if (categoryFilter === 'Vegetarian (Veg)') {
        matchesCat = f.isVeg === true;
      } else if (categoryFilter === 'Non-Vegetarian (Non-Veg)') {
        matchesCat = f.isVeg === false;
      } else if (categoryFilter !== 'All Foods') {
        matchesCat = f.category === categoryFilter;
      }
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [foods, categoryFilter, search]);

  const handleOpenAdd = () => {
    setEditingFood(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (food) => {
    setEditingFood(food);
    setFormOpen(true);
  };

  const handleSubmit = (payload) => {
    if (editingFood) {
      updateFood(editingFood.id, payload);
    } else {
      addFood(payload);
    }
    setFormOpen(false);
  };

  const handleDelete = (food) => {
    if (window.confirm(`Delete "${food.name}" from the catering menu?`)) {
      deleteFood(food.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
            Food Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Curate Veg &amp; Non-Veg dishes across Starters, Main Course, Biryani, Desserts, and Beverages.
          </p>
        </div>
        <Button variant="primary" onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" />
          Add Food Item
        </Button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-cream-200 bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FOOD_FILTER_TABS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? 'bg-forest-700 text-white'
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
          placeholder="Search food items..."
          className="w-full sm:w-72"
        />
      </div>

      {/* Grid */}
      {filteredFoods.length === 0 ? (
        <div className="rounded-2xl border border-cream-200 bg-white p-14 text-center shadow-soft">
          <p className="font-serif text-lg text-gray-600">No food items match your filters.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
              onView={setViewingFood}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingFood ? 'Edit Food Item' : 'Add Food Item'}
        subtitle="Update menu item details, pricing, and availability."
      >
        <FoodForm
          initialData={editingFood}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
        />
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={Boolean(viewingFood)}
        onClose={() => setViewingFood(null)}
        title={viewingFood?.name || 'Dish Details'}
        subtitle={viewingFood?.category}
      >
        {viewingFood && (
          <div className="space-y-4">
            {viewingFood.image && (
              <img
                src={viewingFood.image}
                alt={viewingFood.name}
                className="h-56 w-full rounded-xl object-cover"
              />
            )}
            <div className="flex items-center justify-between">
              <StatusBadge status={viewingFood.available ? 'Available' : 'Unavailable'} />
              <span className="font-serif text-2xl font-bold text-accent-600">
                {formatCurrency(viewingFood.pricePerPerson)} / person
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">{viewingFood.description}</p>
            {viewingFood.dietary?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {viewingFood.dietary.map((d) => (
                  <span
                    key={d}
                    className="rounded-lg bg-cream-100 px-2.5 py-1 text-xs font-medium text-forest-700"
                  >
                    {d}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default FoodManagementPage;
