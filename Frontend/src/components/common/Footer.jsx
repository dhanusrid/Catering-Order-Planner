import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-forest-800 bg-forest-900 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-bold text-white">
                Catering Order Planner
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-200/80">
              Elevating corporate summits, weddings, and private celebrations with seasonal
              culinary craftsmanship and seamless order orchestration.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/80">
              <li><Link to="/" className="hover:text-accent-500 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent-500 transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-accent-500 transition">Catering Services</Link></li>
              <li><Link to="/menu" className="hover:text-accent-500 transition">Seasonal Menu</Link></li>
              <li><Link to="/contact" className="hover:text-accent-500 transition">Book an Event</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">Event Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/80">
              <li><Link to="/services" className="hover:text-accent-500 transition">Wedding Banquets</Link></li>
              <li><Link to="/services" className="hover:text-accent-500 transition">Corporate Summits</Link></li>
              <li><Link to="/services" className="hover:text-accent-500 transition">Birthday Celebrations</Link></li>
              <li><Link to="/services" className="hover:text-accent-500 transition">Family Gatherings</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-cream-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                <span>480 Harrison Street, Suite 200, San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent-500" />
                <span>+1 (415) 555-0188</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent-500" />
                <span>events@cateringplanner.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-forest-800 pt-8 text-xs text-cream-200/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Catering Order Planner. All rights reserved.</p>
          <p>Mon–Sat 8:00 AM – 7:00 PM · Crafted for modern hospitality.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
