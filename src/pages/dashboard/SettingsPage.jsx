import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const SettingsPage = () => {
  const [companyName, setCompanyName] = useState('Catering Order Planner');
  const [taxRate, setTaxRate] = useState('8.0');
  const [serviceFee, setServiceFee] = useState('10.0');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
          Business Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Configure default tax rates, service fees, and Spring Boot API integration preferences.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-cream-200 bg-white p-6 shadow-soft sm:p-8"
      >
        <Input
          label="Business Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Default Sales Tax (%)"
            type="number"
            step="0.1"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
          />
          <Input
            label="Default Service Fee (%)"
            type="number"
            step="0.1"
            value={serviceFee}
            onChange={(e) => setServiceFee(e.target.value)}
          />
        </div>

        <div className="rounded-xl border border-cream-200 bg-cream-50 p-4 text-xs text-gray-600">
          <p className="font-semibold text-forest-800">Backend Integration Status</p>
          <p className="mt-1">
            Axios service in <code>src/services/api.js</code> is pre-configured for{' '}
            <code>http://localhost:8080/api/v1</code> (Java / Spring Boot / MySQL).
          </p>
        </div>

        {saved && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Settings saved.
          </div>
        )}

        <Button type="submit" variant="primary">
          Save Settings
        </Button>
      </form>
    </div>
  );
};

export default SettingsPage;
