import React, { useState } from 'react';
import { ShieldCheck, Calendar, Users, Award, GlassWater, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { EVENT_PACKAGES } from '../data';

export default function Events() {
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    packageId: 'p2',
    approxGuests: '30',
    details: ''
  });
  const [isInquired, setIsInquired] = useState(false);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryData.name && inquiryData.email && inquiryData.approxGuests) {
      setIsInquired(true);
      setInquiryData({ name: '', email: '', phone: '', packageId: 'p2', approxGuests: '30', details: '' });
    }
  };

  return (
    <PageTransition>
      {/* Events Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1600"
            alt="Events background"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Curated buyouts</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Events &amp; Private Dining
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Host elite corporate galas, fine-dining weddings, or wine tasting dinners surrounded by candlelit masonry and crystal ceilings.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 space-y-24">
        
        {/* Packages grid */}
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Elite Collections</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold">Our Banquet Formats</h2>
            <p className="text-xs text-charcoal-400 max-w-sm mx-auto font-light">
              Choose an architectural format below. Pricing is custom negotiated based on private-reserve wine selects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="events-packages-grid">
            {EVENT_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                id={`event-pkg-card-${pkg.id}`}
                className={`rounded-sm overflow-hidden flex flex-col justify-between relative group transition-all duration-400 ${
                  pkg.isPopular
                    ? 'bg-charcoal-900 border-2 border-gold-500 shadow-gold-500/5 shadow-2xl scale-[1.02]'
                    : 'bg-charcoal-900/40 border border-charcoal-900'
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute top-4 right-4 bg-gold-500 text-charcoal-950 font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-none shadow-md">
                    Most Popular Formats
                  </div>
                )}

                <div className="p-8 space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono uppercase tracking-widest text-gold-500 block">
                      {pkg.guests}
                    </span>
                    <h3 className="font-serif text-xl text-white font-bold tracking-tight">
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="flex items-baseline gap-1 py-4 border-y border-charcoal-800/60">
                    <span className="text-xs text-charcoal-500 uppercase tracking-wider font-mono mr-1">Starts at</span>
                    <span className="font-serif text-3xl text-gold-500 font-extrabold">{pkg.price}</span>
                    <span className="text-xs text-charcoal-500 font-mono">/ Guest</span>
                  </div>

                  <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3.5 pt-4 text-xs text-charcoal-300">
                    {pkg.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                        <span className="leading-relaxed font-light">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 pt-0">
                  <button
                    onClick={() => {
                      setInquiryData(prev => ({
                        ...prev,
                        packageId: pkg.id,
                        details: `Enquiry for: ${pkg.name}. `
                      }));
                      // Smooth scroll to form
                      document.getElementById('events-inquiry-anchor')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full py-3 text-center rounded-none text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                      pkg.isPopular
                        ? 'bg-gold-500 text-charcoal-950 font-bold hover:bg-gold-600'
                        : 'bg-charcoal-950 border border-charcoal-800 hover:border-gold-500/30 text-charcoal-400 hover:text-gold-400'
                    }`}
                  >
                    Select This Format
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inquiry Form Block */}
        <section id="events-inquiry-anchor" className="max-w-4xl mx-auto pt-8">
          {isInquired ? (
            <div className="bg-charcoal-900/60 border border-gold-500/25 p-8 sm:p-12 rounded-sm text-center space-y-4 shadow-xl" id="events-success-state">
              <div className="w-12 h-12 bg-gold-500/10 border border-gold-500 rounded-full flex items-center justify-center mx-auto text-gold-500">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-serif text-xl text-white font-bold">Banquet Inquiry Lodged</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light max-w-md mx-auto">
                Thank you. Your custom private dining inquiry has been filed directly with our Special Events Captain. We will contact you within 24 hours to negotiate menu designs and floor blueprints.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setIsInquired(false)}
                  className="bg-charcoal-950 border border-charcoal-800 hover:border-gold-500/30 text-charcoal-400 hover:text-gold-400 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all cursor-pointer"
                >
                  Submit Another Event Request
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-8 sm:p-10 rounded-sm">
              <div className="space-y-1.5 mb-8 text-left">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-500">Banquet Admissions</span>
                <h2 className="font-serif text-2xl text-white font-bold tracking-tight">
                  Bespoke Inquiry Ledger
                </h2>
              </div>

              <form onSubmit={handleSubmitInquiry} className="space-y-6" id="events-form">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="ev-name">
                      Full Name *
                    </label>
                    <input
                      id="ev-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Lord Harrison Vance"
                      value={inquiryData.name}
                      onChange={(e) => setInquiryData({ ...inquiryData, name: e.target.value })}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="ev-email">
                      Email Address *
                    </label>
                    <input
                      id="ev-email"
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. harrison@vance.com"
                      value={inquiryData.email}
                      onChange={(e) => setInquiryData({ ...inquiryData, email: e.target.value })}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="ev-phone">
                      Contact Phone
                    </label>
                    <input
                      id="ev-phone"
                      type="tel"
                      name="phone"
                      placeholder="e.g. (310) 555-8822"
                      value={inquiryData.phone}
                      onChange={(e) => setInquiryData({ ...inquiryData, phone: e.target.value })}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="ev-pkg">
                      Chosen Format
                    </label>
                    <select
                      id="ev-pkg"
                      value={inquiryData.packageId}
                      onChange={(e) => setInquiryData({ ...inquiryData, packageId: e.target.value })}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0 appearance-none"
                    >
                      {EVENT_PACKAGES.map(pkg => (
                        <option key={pkg.id} value={pkg.id} className="bg-charcoal-950 text-white">
                          {pkg.name} ({pkg.guests})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="ev-guests">
                      Approximate Guests *
                    </label>
                    <input
                      id="ev-guests"
                      type="number"
                      required
                      placeholder="e.g. 35"
                      value={inquiryData.approxGuests}
                      onChange={(e) => setInquiryData({ ...inquiryData, approxGuests: e.target.value })}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="ev-details">
                    Banquet Ambitions &amp; Requirements
                  </label>
                  <textarea
                    id="ev-details"
                    rows={4}
                    placeholder="Provide details about dates, special menu desires, wine vintage preferences..."
                    value={inquiryData.details}
                    onChange={(e) => setInquiryData({ ...inquiryData, details: e.target.value })}
                    className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase py-4 transition-all duration-300 rounded-none cursor-pointer flex items-center justify-center gap-2"
                  >
                    Submit Banquet Inquiry
                    <ArrowRight size={14} className="stroke-[2.5px]" />
                  </button>
                </div>

              </form>
            </div>
          )}
        </section>

      </div>
    </PageTransition>
  );
}
