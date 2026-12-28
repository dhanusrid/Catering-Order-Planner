import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Clock,
  ShieldCheck,
  Sparkles,
  Check,
  Quote,
} from 'lucide-react';
import Button from '../../components/common/Button';
import {
  IMAGES,
  CATEGORIES,
  FEATURED_PACKAGES,
  TESTIMONIALS,
} from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';

const WHY_CHOOSE_US = [
  {
    icon: Sparkles,
    title: 'Seasonal Chef-Driven Menus',
    description:
      'Every dish is crafted from locally sourced, seasonal ingredients with thoughtful accommodations for vegan, vegetarian, and gluten-free guests.',
  },
  {
    icon: Clock,
    title: 'On-Time Event Orchestration',
    description:
      'Dedicated banquet captains, real-time headcount tracking, and punctual setup ensure your event timeline flows without friction.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Per-Guest Pricing',
    description:
      'Clear per-person rates, itemized service fees, and zero hidden charges—built for effortless corporate and private budgeting.',
  },
  {
    icon: Award,
    title: 'White-Glove Hospitality',
    description:
      'From artisanal brass chafing displays to uniformed waitstaff, we bring fine-dining presentation directly to your venue.',
  },
];

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-forest-900 text-white">
        <div className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="Luxury catering banquet table spread"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-900/75 to-forest-900/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/40 bg-accent-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300">
              Bespoke Event Catering &amp; Order Planning
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Unforgettable Dining, Planned to Perfection.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-cream-200/90 sm:text-lg">
              From executive boardroom breakfasts to 200-guest estate weddings, Catering Order
              Planner pairs Michelin-inspired seasonal cuisine with seamless event coordination.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/contact">
                <Button variant="accent" size="lg">
                  Book Catering
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/menu">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-cream-200/50 text-white hover:bg-white/10"
                >
                  Explore Seasonal Menu
                </Button>
              </Link>
            </div>

            <div aria-label="Catering track record statistics" className="mt-12 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div>
                <p className="font-serif text-2xl font-bold text-amber-300 sm:text-3xl">1,200+</p>
                <p className="mt-1 text-xs text-cream-200/80">Events Catered</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-300 sm:text-3xl">99.4%</p>
                <p className="mt-1 text-xs text-cream-200/80">On-Time Setup</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-300 sm:text-3xl">4.9 / 5</p>
                <p className="mt-1 text-xs text-cream-200/80">Client Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Food Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
              Curated Culinary Collections
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
              Popular Food Categories
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-accent-600"
          >
            View Full Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${encodeURIComponent(cat.name)}`}
              className="group overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-serif text-xl font-bold text-white">
                  {cat.name}
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-gray-600">{cat.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 group-hover:gap-2 transition-all">
                  Browse {cat.name} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Catering Packages */}
      <section className="bg-cream-200/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
              All-Inclusive Event Packages
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
              Featured Catering Packages
            </h2>
            <p className="mt-3 text-sm text-gray-600 sm:text-base">
              Turnkey culinary experiences tailored to your guest count, venue, and occasion.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {FEATURED_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={pkg.image} alt={pkg.name} className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-forest-900/90 px-3 py-1 text-xs font-semibold text-white">
                    {pkg.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-bold text-forest-900">{pkg.name}</h3>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="font-serif text-3xl font-bold text-accent-600">
                      {formatCurrency(pkg.pricePerGuest)}
                    </span>
                    <span className="text-xs text-gray-500">
                      / guest (min. {pkg.minGuests} guests)
                    </span>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-cream-200 pt-5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="mt-6">
                    <Button variant="primary" className="w-full">
                      Reserve This Package
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
            The Planner Difference
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
            Why Choose Catering Order Planner
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft transition hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-forest-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-500">
              Client Stories
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              Trusted by Hosts &amp; Event Planners
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-forest-800 bg-forest-800/60 p-7"
              >
                <div>
                  <Quote className="h-8 w-8 text-accent-500 opacity-80" />
                  <p className="mt-4 text-sm leading-relaxed text-cream-100/90">“{t.quote}”</p>
                </div>
                <div className="mt-6 border-t border-forest-700 pt-4">
                  <p className="font-serif text-base font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-cream-200/70">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-forest-800 to-forest-700 px-8 py-12 text-white shadow-card md:flex-row">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Ready to plan your next unforgettable gathering?
            </h2>
            <p className="mt-2 text-sm text-cream-200">
              Request a custom tasting or sign in to the portal to build your event order online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact">
              <Button variant="accent" size="lg">
                Book Catering Now
              </Button>
            </Link>
            <Link to="/login">
              <Button
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:bg-white/10"
              >
                Client Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
