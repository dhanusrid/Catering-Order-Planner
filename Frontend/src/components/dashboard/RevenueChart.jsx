import React from 'react';
import { MONTHLY_REVENUE } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';

const RevenueChart = () => {
  const maxRevenue = Math.max(...MONTHLY_REVENUE.map((d) => d.revenue));

  return (
    <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-serif text-lg font-semibold text-forest-800">Monthly Revenue Overview</h3>
          <p className="text-xs text-gray-500">6-month catering revenue &amp; order volume</p>
        </div>
        <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">
          +24.6% vs prior half
        </span>
      </div>

      <div className="flex h-56 items-end justify-between gap-3 pt-4">
        {MONTHLY_REVENUE.map((item) => {
          const heightPct = Math.round((item.revenue / maxRevenue) * 100);
          return (
            <div key={item.month} className="group flex flex-1 flex-col items-center gap-2">
              <div className="relative flex w-full flex-col items-center justify-end h-44">
                <div className="pointer-events-none mb-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="whitespace-nowrap rounded-lg bg-forest-900 px-2 py-1 text-[11px] font-semibold text-white shadow">
                    {formatCurrency(item.revenue)}
                  </span>
                </div>
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-forest-700 to-forest-600 transition-all duration-300 group-hover:from-accent-600 group-hover:to-accent-500"
                />
              </div>
              <div className="text-center">
                <span className="block text-xs font-semibold text-gray-700">{item.month}</span>
                <span className="block text-[10px] text-gray-400">{item.orders} orders</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RevenueChart;
