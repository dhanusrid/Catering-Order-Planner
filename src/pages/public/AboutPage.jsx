import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Award, Users, Leaf } from 'lucide-react';
import Button from '../../components/common/Button';
import { IMAGES } from '../../data/mockData';

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: 'Farm-to-Banquet Sourcing',
    description: 'Over 80% of our produce and artisan dairy is sourced from regional farms within 100 miles.',
  },
  {
    icon: Users,
    title: 'Dedicated Hospitality Teams',
    description: 'Trained chefs, sommeliers, and banquet captains ensure seamless service for 20 to 500+ guests.',
  },
  {
    icon: Award,
    title: 'Zero-Stress Order Planning',
    description: 'Our integrated digital order planner keeps menus, dietary notes, and invoices crystal clear.',
  },
];

const AboutPage = () => {
  return (
    <div>
      {/* Header */}
      <section className="bg-forest-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-500">
            Our Story &amp; Craft
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Culinary Artistry Meets Precision Event Planning
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-200/85">
            Founded in San Francisco, Catering Order Planner brings restaurant-caliber dining and
            modern operational clarity to weddings, corporate conferences, and milestone celebrations.
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={IMAGES.dinner}
              alt="Fine dining catering plates"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
              Who We Are
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-900">
              Designed for Hosts Who Refuse to Compromise on Taste or Logistics
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              We started with a simple observation: great catering often suffers from opaque
              spreadsheets and slow communication. By combining an executive culinary team with a
              purpose-built Catering Order Planner platform, we give clients and event managers
              complete visibility from menu tasting to final plating.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              Whether orchestrating a 160-seat wedding banquet or daily executive luncheons, our
              kitchens operate with precision, warmth, and uncompromising food safety standards.
            </p>
            <div className="mt-6">
              <Link to="/services">
                <Button variant="primary">Explore Our Services</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-cream-200/60 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-cream-200 bg-white p-8 shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-forest-900">Our Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              To deliver unforgettable, chef-crafted dining experiences backed by transparent
              pricing, responsive service, and effortless digital order management for every host.
            </p>
          </div>

          <div className="rounded-2xl border border-cream-200 bg-white p-8 shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-forest-900">Our Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              To set the modern standard for sustainable, technology-enabled hospitality—where
              seasonal ingredients, culinary creativity, and operational excellence unite.
            </p>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-forest-900">Service Highlights</h2>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-700 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
