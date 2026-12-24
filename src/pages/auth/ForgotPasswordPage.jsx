import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-cream-200 bg-white p-8 text-center shadow-soft">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-4 font-serif text-2xl font-bold text-forest-900">Check Your Inbox</h2>
        <p className="mt-2 text-sm text-gray-600">
          In a connected backend environment, password reset instructions would be sent to{' '}
          <span className="font-semibold">{email}</span>.
        </p>
        <Link to="/login" className="mt-6 inline-block">
          <Button variant="primary">Return to Sign In</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-forest-900">Reset Password</h1>
      <p className="mt-2 text-sm text-gray-600">
        Enter the email associated with your account and we’ll send a reset link.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label="Email Address"
          name="email"
          type="email"
          icon={Mail}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          placeholder="you@example.com"
          error={error}
          required
        />

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Send Reset Instructions
        </Button>

        <p className="text-center text-xs text-gray-600">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-forest-700 hover:text-accent-600">
            Back to Sign In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
