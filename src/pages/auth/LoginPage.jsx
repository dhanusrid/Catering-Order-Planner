import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShieldAlert } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth, DEMO_ACCOUNTS } from '../../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (authError) setAuthError('');
  };

  const validate = () => {
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Enter a valid email address';
    }
    if (!formData.password || formData.password.length < 6) {
      next.password = 'Password must be at least 6 characters';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const res = login(formData.email, formData.password);
    if (!res.success) {
      setAuthError(res.message);
      return;
    }
    navigate('/dashboard');
  };

  const fillDemo = (account) => {
    setFormData({ email: account.email, password: account.password });
    setErrors({});
    setAuthError('');
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-forest-900">Sign In</h1>
      <p className="mt-2 text-sm text-gray-600">
        Access your Catering Order Planner dashboard and event bookings.
      </p>

      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
        <div className="flex items-start gap-2">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold">Frontend Demo Authentication</p>
            <p className="mt-0.5 text-amber-800">
              Uses browser <code>localStorage</code> for previewing Admin, Manager, and Customer
              roles. Not intended as production security.
            </p>
          </div>
        </div>
      </div>

      {authError && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label="Email Address"
          name="email"
          type="email"
          icon={Mail}
          value={formData.email}
          onChange={handleChange}
          placeholder="admin@catering.com"
          error={errors.email}
          required
        />

        <Input
          label="Password"
          name="password"
          type="password"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
          placeholder="••••••••"
          error={errors.password}
          required
        />

        <div className="flex items-center justify-between text-xs">
          <Link to="/forgot-password" className="font-semibold text-forest-700 hover:text-accent-600">
            Forgot password?
          </Link>
          <Link to="/register" className="font-semibold text-accent-600 hover:text-accent-700">
            Create an account
          </Link>
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Sign In to Portal
        </Button>
      </form>

      <div className="mt-7 border-t border-cream-300 pt-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Quick Demo Credentials
        </p>
        <div className="grid gap-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.id}
              type="button"
              onClick={() => fillDemo(acc)}
              className="flex items-center justify-between rounded-xl border border-cream-300 bg-white px-3.5 py-2 text-left text-xs transition hover:border-forest-700 hover:bg-forest-50/40"
            >
              <div>
                <span className="font-bold text-forest-800">{acc.role}</span>
                <span className="ml-2 text-gray-500">{acc.email}</span>
              </div>
              <span className="font-mono text-[11px] text-accent-600">{acc.password}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
