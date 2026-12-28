import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const prefilledDish = searchParams.get('dish') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Corporate',
    eventDate: '',
    guestCount: '50',
    eventTime: '12:00 PM (Lunch)',
    message: prefilledDish ? `Interested in catering including: ${prefilledDish}` : '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'Valid email is required';
    if (!formData.phone.trim()) next.phone = 'Phone number is required';
    if (Number(formData.guestCount) < 10) next.guestCount = 'Minimum catering order is 10 guests';
    if (!formData.message.trim()) next.message = 'Please share a few details about your event';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <section className="bg-forest-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-500">
            Book Your Event
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Contact &amp; Inquiries</h1>
          <p className="mt-3 max-w-2xl text-sm text-cream-200/85 sm:text-base">
            Tell us about your upcoming celebration or corporate gathering. Our event specialists
            respond within 4 business hours with a tailored proposal.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Contact Information & Location */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft">
              <h2 className="font-serif text-2xl font-bold text-forest-900">Get in Touch</h2>
              <p className="mt-2 text-sm text-gray-600">
                Visit our culinary tasting studio or reach our planning desk directly.
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Tasting Studio &amp; Kitchen</p>
                    <p className="text-gray-600">480 Harrison Street, Suite 200, San Francisco, CA 94105</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+1 (415) 555-0188</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">events@cateringplanner.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Studio Hours</p>
                    <p className="text-gray-600">Mon – Sat: 8:00 AM – 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="overflow-hidden rounded-2xl border border-cream-200 bg-forest-800 p-6 text-white shadow-soft">
              <h3 className="font-serif text-lg font-semibold">Service Area</h3>
              <p className="mt-2 text-sm text-cream-200/85">
                Serving San Francisco, Napa Valley, Sonoma, Silicon Valley, and the East Bay with
                climate-controlled culinary transport.
              </p>
              <div className="mt-4 rounded-xl bg-forest-900/70 p-4 text-xs text-cream-200">
                <p className="font-semibold text-amber-300">SOMA Culinary HQ</p>
                <p className="mt-1">Complimentary valet parking available for scheduled menu tastings.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-soft sm:p-8 lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-forest-900">
                  Inquiry Received!
                </h3>
                <p className="mt-2 max-w-md text-sm text-gray-600">
                  Thank you, <span className="font-semibold">{formData.name}</span>. Our event
                  coordinator will review your {formData.eventType.toLowerCase()} details and reach
                  out to <span className="font-semibold">{formData.email}</span> shortly.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      eventType: 'Corporate',
                      eventDate: '',
                      guestCount: '50',
                      message: '',
                    });
                  }}
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-forest-900">
                    Request a Catering Proposal
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Share your event details and our team will craft a custom menu &amp; quote.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jordan Taylor"
                    error={errors.name}
                    required
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jordan@company.com"
                    error={errors.email}
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (415) 555-0192"
                    error={errors.phone}
                    required
                  />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Event Type
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                    >
                      <option value="Wedding">Wedding Catering</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Birthday">Birthday Celebration</option>
                      <option value="Family Function">Family Function</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Preferred Event Date"
                    name="eventDate"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Preferred Service Time</label>
                    <select
                      name="eventTime"
                      value={formData.eventTime}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-forest-700 focus:outline-none"
                    >
                      <option value="08:30 AM (Breakfast)">08:30 AM (Breakfast)</option>
                      <option value="12:00 PM (Lunch)">12:00 PM (Lunch)</option>
                      <option value="04:30 PM (Evening Snacks)">04:30 PM (Evening Snacks)</option>
                      <option value="07:30 PM (Dinner Banquet)">07:30 PM (Dinner Banquet)</option>
                    </select>
                  </div>
                  <Input
                    label="Estimated Guest Count"
                    name="guestCount"
                    type="number"
                    min="10"
                    value={formData.guestCount}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Event Details &amp; Dietary Notes <span className="text-accent-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your venue, preferred cuisine, or dietary requirements..."
                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-700/15 ${
                      errors.message ? 'border-red-500' : 'border-cream-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto">
                  Submit Catering Inquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
