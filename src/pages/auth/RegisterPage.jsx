import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Customer',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) setServerError('');
  };

  const validate = () => {
    const next = {};
    if (formData.name.trim().length < 2) next.name = 'Full name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Valid email address is required';
    }
    if (!formData.password || formData.password.length < 6) {
      next.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      next.confirmPassword = 'Passwords do not match';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const res = register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      password: formData.password,
    });

    if (!res.success) {
      setServerError(res.message);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-forest-900">Create Account</h1>
      <p className="mt-2 text-sm text-gray-600">
        Register to plan events, customize menus, and track your catering orders.
      </p>

      {serverError && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label="Full Name"
          name="name"
          icon={User}
          value={formData.name}
          onChange={handleChange}
          placeholder="Alex Morgan"
          error={errors.name}
          required
        />

        <Input
          label="Email Address"
          name="email"
          type="email"
          icon={Mail}
          value={formData.email}
          onChange={handleChange}
          placeholder="alex@example.com"
          error={errors.email}
          required
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Phone"
            name="phone"
            icon={Phone}
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (415) 555-0140"
          />

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Account Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15"
            >
              <option value="Customer">Customer</option>
              <option value="Manager">Manager (Demo)</option>
              <option value="Admin">Admin (Demo)</option>
            </select>
          </div>
        </div>

        <Input
          label="Password"
          name="password"
          type="password"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
          placeholder="Min. 6 characters"
          error={errors.password}
          required
        />

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          icon={Lock}
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat password"
          error={errors.confirmPassword}
          required
        />

        <Button type="submit" variant="accent" size="lg" className="w-full">
          Create Account
        </Button>

        <p className="text-center text-xs text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-forest-700 hover:text-accent-600">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
