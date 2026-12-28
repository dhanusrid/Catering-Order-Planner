import React, { useState } from 'react';
import { Plus, Trash2, Utensils } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import { IMAGES } from '../../data/mockData';

const CategoryPage = () => {
  const { categories, foods, addCategory, deleteCategory } = useOrders();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Category name is required');
      return;
    }
    addCategory({
      name: name.trim(),
      description: description.trim() || 'Seasonal culinary selection.',
      image: IMAGES.lunch,
    });
    setName('');
    setDescription('');
    setError('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
            Food Categories
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Organize menu offerings into structured meal periods and service styles.
          </p>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Category
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => {
          const count = foods.filter((f) => f.category === cat.name).length;
          return (
            <div
              key={cat.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft"
            >
              <div className="relative h-40 bg-cream-200">
                {cat.image ? (
                  <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <Utensils className="h-8 w-8" />
                  </div>
                )}
                <span className="absolute right-3 top-3 rounded-full bg-forest-900/85 px-2.5 py-1 text-xs font-semibold text-white">
                  {count} dishes
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-bold text-forest-900">{cat.name}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-600">{cat.description}</p>
                {!['Starters', 'Main Course', 'Biryani', 'Desserts', 'Beverages'].includes(cat.name) && (
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove Category
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Menu Category"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Category Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g., Desserts & Pastries"
            error={error}
            required
          />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of this meal category..."
              className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Category
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CategoryPage;
