import React from 'react';
import { TrendingUp } from 'lucide-react';

const StatsCard = ({ title, value, subtitle, icon: Icon, trend, accent = 'forest' }) => {
  const iconColors = {
    forest: 'bg-forest-50 text-forest-700',
    orange: 'bg-accent-50 text-accent-600',
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
  };

  return (
    <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{title}</p>
          <p className="mt-2 font-serif text-3xl font-bold text-gray-900">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconColors[accent] || iconColors.forest}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {(subtitle || trend) && (
        <div className="mt-4 flex items-center gap-2 text-xs">
          {trend && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
              <TrendingUp className="h-3 w-3" />
              {trend}
            </span>
          )}
          {subtitle && <span className="text-gray-500">{subtitle}</span>}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
