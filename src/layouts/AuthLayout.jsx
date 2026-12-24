import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { UtensilsCrossed, ArrowLeft } from 'lucide-react';
import { IMAGES } from '../data/mockData';

const AuthLayout = () => {
  return (
    <div className="flex min-h-screen bg-cream-100">
      <div className="relative hidden w-1/2 overflow-hidden bg-forest-900 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img
          src={IMAGES.hero}
          alt="Luxury catering banquet"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white shadow">
            <UtensilsCrossed className="h-6 w-6" />
          </div>
          <div>
            <span className="block font-serif text-xl font-bold text-white">
              Catering Order Planner
            </span>
            <span className="block text-xs uppercase tracking-widest text-accent-500">
              Operations &amp; Client Portal
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-md">
          <blockquote className="font-serif text-2xl font-medium leading-relaxed text-white">
            “Exceptional hospitality begins long before the first course is plated—it starts with
            effortless planning.”
          </blockquote>
          <p className="mt-4 text-sm text-cream-200/80">
            Coordinate menus, headcounts, kitchen prep, and client billing from one refined workspace.
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-accent-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Public Website
          </Link>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
