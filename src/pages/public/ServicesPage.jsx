import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Cake, Building2, Users, Check, ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button';
import { IMAGES } from '../../data/mockData';

const SERVICES = [
  {
    id: 'wedding',
    icon: Heart,
    title: 'Wedding Catering',
    subtitle: 'Plated Banquets, Cocktail Hours & Champagne Service',
    image: IMAGES.hero,
    description:
      'Your wedding menu should reflect your story. Our culinary team crafts multi-course plated dinners, passed hors d’oeuvres, and late-night bites with dedicated banquet captains.',
    highlights: [
      'Private menu tasting for up to 4 guests',
      'Custom dietary accommodations & kids’ menus',
      'Uniformed waitstaff, bartenders & table styling',
    ],
  },
  {
    id: 'corporate',
    icon: Building2,
    title: 'Corporate Events',
    subtitle: 'Executive Summits, Board Luncheons & Galas',
    image: IMAGES.lunch,
    description:
      'Energize teams and impress clients with punctual breakfast spreads, balanced Mediterranean lunch buffets, and individually labeled dietary selections.',
    highlights: [
      'Reliable 7:30 AM – 8:00 PM delivery windows',
      'Clear allergen & dietary labeling on every dish',
      'Consolidated corporate invoicing & PO support',
    ],
  },
  {
    id: 'birthday',
    icon: Cake,
    title: 'Birthday Catering',
    subtitle: 'Milestone Dinners, Garden Parties & Cocktail Soirées',
    image: IMAGES.snacks,
    description:
      'Celebrate milestone birthdays without spending the evening in the kitchen. Choose from interactive grazing tables, chef-attended stations, or intimate plated dinners.',
    highlights: [
      'Artisanal charcuterie & bruschetta bars',
      'Flexible guest counts starting at 20 guests',
      'Full setup, warmers, and post-party cleanup',
    ],
  },
  {
    id: 'family',
    icon: Users,
    title: 'Family Functions',
    subtitle: 'Anniversaries, Reunions & Holiday Feasts',
    image: IMAGES.breakfast,
    description:
      'Warm, generous family-style platters and brunch spreads designed to bring generations together around a vibrant table.',
    highlights: [
      'Abundant family-style or buffet service',
      'Weekend brunch & afternoon tea options',
      'Kid-friendly classics alongside gourmet mains',
    ],
  },
];

const ServicesPage = () => {
  return (
    <div>
      <section className="bg-forest-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-500">
            Tailored Hospitality
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Catering Services for Every Occasion
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-200/85">
            Whether hosting an intimate family milestone or a 300-guest corporate summit, we adapt
            our service style, staffing, and menu to fit your vision.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {SERVICES.map((service, idx) => {
          const Icon = service.icon;
          const reversed = idx % 2 === 1;
          return (
            <div
              key={service.id}
              className="grid items-center gap-10 rounded-3xl border border-cream-200 bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-2"
            >
              <div className={`overflow-hidden rounded-2xl ${reversed ? 'lg:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="h-72 w-full object-cover sm:h-80"
                />
              </div>

              <div className={reversed ? 'lg:order-1' : ''}>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold text-forest-900">
                  {service.title}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-600">
                  {service.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <Check className="h-4 w-4 shrink-0 text-forest-700" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/contact">
                    <Button variant="primary">
                      Request a Quote <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/menu">
                    <Button variant="outline">View Menu</Button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default ServicesPage;
