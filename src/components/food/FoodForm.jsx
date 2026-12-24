import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { IMAGES } from '../../data/mockData';

const CATEGORY_DEFAULT_IMAGES = {
  Starters: IMAGES.starters,
  'Main Course': IMAGES.mainCourse,
  Biryani: IMAGES.biryani,
  Desserts: IMAGES.desserts,
  Beverages: IMAGES.beverages,
};

const FoodForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Main Course',
    isVeg: true,
    description: '',
    pricePerPerson: '',
    image: IMAGES.mainCourse,
    available: true,
    dietary: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        category: initialData.category || 'Main Course',
        isVeg: initialData.isVeg ?? true,
        description: initialData.description || '',
        pricePerPerson: initialData.pricePerPerson ?? '',
        image:
          initialData.image ||
          CATEGORY_DEFAULT_IMAGES[initialData.category] ||
          IMAGES.mainCourse,
        available: initialData.available ?? true,
        dietary: Array.isArray(initialData.dietary) ? initialData.dietary.join(', ') : '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      const next = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };
      if (name === 'category' && !initialData) {
        next.image = CATEGORY_DEFAULT_IMAGES[value] || IMAGES.mainCourse;
      }
      return next;
    });
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Food name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    const price = Number(formData.pricePerPerson);
    if (!price || price <= 0) newErrors.pricePerPerson = 'Enter a valid price per plate';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const dietaryArray = formData.dietary
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSubmit({
      name: formData.name.trim(),
      category: formData.category,
      isVeg: formData.isVeg,
      description: formData.description.trim(),
      pricePerPerson: Number(formData.pricePerPerson),
      image: formData.image.trim() || CATEGORY_DEFAULT_IMAGES[formData.category],
      available: formData.available,
      dietary: dietaryArray,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Food Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g., Paneer Butter Masala"
        error={errors.name}
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Category <span className="text-accent-500">*</span>
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15"
          >
            <option value="Starters">Starters</option>
            <option value="Main Course">Main Course</option>
            <option value="Biryani">Biryani</option>
            <option value="Desserts">Desserts</option>
            <option value="Beverages">Beverages</option>
          </select>
        </div>

        <Input
          label="Price Per Plate (USD)"
          name="pricePerPerson"
          type="number"
          step="0.50"
          min="1"
          value={formData.pricePerPerson}
          onChange={handleChange}
          placeholder="14.00"
          error={errors.pricePerPerson}
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Dietary Type
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setFormData((p) => ({ ...p, isVeg: true }))}
            className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition ${
              formData.isVeg
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                : 'border-cream-300 bg-white text-gray-600'
            }`}
          >
            Vegetarian (Veg)
          </button>
          <button
            type="button"
            onClick={() => setFormData((p) => ({ ...p, isVeg: false }))}
            className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition ${
              !formData.isVeg
                ? 'border-red-600 bg-red-50 text-red-700'
                : 'border-cream-300 bg-white text-gray-600'
            }`}
          >
            Non-Vegetarian (Non-Veg)
          </button>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Description <span className="text-accent-500">*</span>
        </label>
        <textarea
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe ingredients, preparation, and presentation..."
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15 ${
            errors.description ? 'border-red-500' : 'border-cream-300'
          }`}
        />
        {errors.description && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.description}</p>
        )}
      </div>

      <Input
        label="Image URL (or keep category default)"
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="https://..."
      />

      <Input
        label="Dietary Tags (comma-separated)"
        name="dietary"
        value={formData.dietary}
        onChange={handleChange}
        placeholder="Vegetarian, Gluten-Free"
      />

      <label className="flex cursor-pointer items-center gap-2.5 pt-1">
        <input
          type="checkbox"
          name="available"
          checked={formData.available}
          onChange={handleChange}
          className="h-4 w-4 rounded border-gray-300 text-forest-700 focus:ring-forest-600"
        />
        <span className="text-sm font-medium text-gray-700">Available for event bookings</span>
      </label>

      <div className="flex justify-end gap-3 border-t border-cream-200 pt-4">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Save Changes' : 'Add Food Item'}
        </Button>
      </div>
    </form>
  );
};

export default FoodForm;
