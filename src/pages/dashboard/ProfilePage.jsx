import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [title, setTitle] = useState(user?.title || '');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ name, phone, title });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">My Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Update your display name, contact phone, and role details.
        </p>
      </div>

      <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="mb-6 flex items-center gap-4 border-b border-cream-200 pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-700 font-serif text-2xl font-bold text-white">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-forest-900">{user?.name}</h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <span className="mt-1 inline-block rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-semibold text-accent-700">
              {user?.role}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <Input label="Title / Role Label" value={title} onChange={(e) => setTitle(e.target.value)} />

          {saved && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Profile updated in local session.
            </div>
          )}

          <Button type="submit" variant="primary">
            Save Profile Changes
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
