import React, { useState, useMemo } from 'react';
import { Plus, Eye, Edit2, Trash2, Mail, Phone, MapPin } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import { formatCurrency, formatDate } from '../../utils/formatters';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  address: '',
  type: 'Corporate',
};

const CustomerPage = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useOrders();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [viewingCustomer, setViewingCustomer] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesType = typeFilter === 'All' || c.type === typeFilter;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [customers, search, typeFilter]);

  const openAddModal = () => {
    setEditingCustomer(null);
    setFormData(EMPTY_FORM);
    setErrors({});
    setFormOpen(true);
  };

  const openEditModal = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      type: customer.type || 'Corporate',
    });
    setErrors({});
    setFormOpen(true);
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Customer name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'Valid email is required';
    if (!formData.phone.trim()) next.phone = 'Phone number is required';
    if (!formData.address.trim()) next.address = 'Address is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, formData);
    } else {
      addCustomer(formData);
    }
    setFormOpen(false);
  };

  const handleDelete = (customer) => {
    if (window.confirm(`Delete customer "${customer.name}"?`)) {
      deleteCustomer(customer.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
            Customer Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage corporate accounts, wedding clients, and private event hosts.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Customer
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-cream-200 bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {['All', 'Corporate', 'Wedding', 'Private'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                typeFilter === t
                  ? 'bg-forest-700 text-white'
                  : 'bg-cream-100 text-gray-700 hover:bg-cream-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-gray-500">{filteredCustomers.length} clients</span>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search name, email, phone..."
          className="w-full sm:w-72"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-cream-200 bg-cream-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-3.5">Customer Name</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Address</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Total Spent</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-gray-500">
                    No customers match your search or filter.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((c) => (
                  <tr key={c.id} className="transition hover:bg-cream-50/70">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-forest-900">{c.name}</p>
                      <p className="text-xs text-gray-400">Joined {formatDate(c.joinedDate)}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-gray-800">{c.email}</p>
                      <p className="text-xs text-gray-500">{c.phone}</p>
                    </td>
                    <td className="max-w-xs truncate px-5 py-4 text-gray-600">{c.address}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-cream-100 px-2.5 py-1 text-xs font-semibold text-forest-800">
                        {c.type}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-900">
                      {formatCurrency(c.totalSpent)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setViewingCustomer(c)}
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-cream-200 hover:text-forest-800"
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(c)}
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-forest-50 hover:text-forest-700"
                          title="Edit customer"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c)}
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete customer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        subtitle="Store client contact details for seamless order creation."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Customer Name"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Eleanor Vance"
            error={errors.name}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="client@company.com"
              error={errors.email}
              required
            />
            <Input
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (415) 555-0190"
              error={errors.phone}
              required
            />
          </div>
          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="450 Montgomery St, San Francisco, CA"
            error={errors.address}
            required
          />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Client Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-forest-700 focus:outline-none"
            >
              <option value="Corporate">Corporate</option>
              <option value="Wedding">Wedding</option>
              <option value="Private">Private</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 border-t border-cream-200 pt-4">
            <Button variant="ghost" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingCustomer ? 'Save Changes' : 'Create Customer'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* View Customer Modal */}
      <Modal
        isOpen={Boolean(viewingCustomer)}
        onClose={() => setViewingCustomer(null)}
        title={viewingCustomer?.name || 'Customer Details'}
        subtitle={`${viewingCustomer?.type || ''} Client`}
      >
        {viewingCustomer && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-cream-50 p-3.5">
              <Mail className="h-4 w-4 text-forest-700" />
              <span>{viewingCustomer.email}</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-cream-50 p-3.5">
              <Phone className="h-4 w-4 text-forest-700" />
              <span>{viewingCustomer.phone}</span>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-cream-50 p-3.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
              <span>{viewingCustomer.address}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-cream-200 p-4">
                <p className="text-xs text-gray-500">Total Orders</p>
                <p className="mt-1 font-serif text-2xl font-bold text-forest-800">
                  {viewingCustomer.totalOrders}
                </p>
              </div>
              <div className="rounded-xl border border-cream-200 p-4">
                <p className="text-xs text-gray-500">Lifetime Spend</p>
                <p className="mt-1 font-serif text-2xl font-bold text-accent-600">
                  {formatCurrency(viewingCustomer.totalSpent)}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CustomerPage;
