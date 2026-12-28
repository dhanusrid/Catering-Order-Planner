import React from 'react';

const STATUS_STYLES = {
  Pending: 'bg-amber-100 text-amber-800 border-amber-200',
  Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'In Preparation': 'bg-orange-100 text-orange-800 border-orange-200',
  Completed: 'bg-forest-100 text-forest-800 border-forest-200',
  Cancelled: 'bg-red-100 text-red-700 border-red-200',
  Paid: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Partial: 'bg-amber-100 text-amber-800 border-amber-200',
  Unpaid: 'bg-rose-100 text-rose-700 border-rose-200',
  Available: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Unavailable: 'bg-gray-100 text-gray-600 border-gray-200',
};

const StatusBadge = ({ status, className = '' }) => {
  const style = STATUS_STYLES[status] || 'bg-gray-100 text-gray-700 border-gray-200';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style} ${className}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
