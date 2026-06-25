import React, { useState } from 'react';
import { Calendar, Clock, Users, BookOpen, ShieldCheck, Phone, Mail, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '18:00',
    guests: '2',
    seatingPreference: 'main-salon',
    specialRequests: '',
    allergiesDeclared: false
  });

  const [isBooked, setIsBooked] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const timeSlots = [
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.date) {
      // Generate a dynamic luxury booking ID
      const newBookingId = 'ARL-' + Math.floor(100000 + Math.random() * 900000);
      setBookingId(newBookingId);
      setIsBooked(true);
    }
  };

  return (
    <PageTransition>
      {/* Reservation Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1600"
            alt="Reservation banner background"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Secured Seatings</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Book Your Table
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Reserve your chapter in our fine-dining narrative. Enjoy private candlelit salons, custom tasting flights, and dedicated hospitality captains.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        {isBooked ? (
          /* Booked Success State (A beautiful upscale confirmation letter) */
          <div className="max-w-3xl mx-auto bg-charcoal-900 border border-gold-500/30 p-8 sm:p-12 rounded-sm shadow-2xl space-y-8" id="booking-success-container">
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gold-500/10 border-2 border-gold-500 rounded-full flex items-center justify-center mx-auto text-gold-500">
                <ShieldCheck size={32} className="stroke-[1.5px]" />
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-500">Reservation Confirmed</span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold">
                Welcome to the Inner Circle
              </h2>
              <div className="text-xs font-mono text-charcoal-400">
                Booking Reference ID: <span className="text-gold-400 font-bold font-sans text-sm tracking-widest">{bookingId}</span>
              </div>
            </div>

            {/* Custom confirmation letter style */}
            <div className="border-t border-b border-charcoal-800 py-6 space-y-5">
              <p className="text-sm text-charcoal-300 font-light leading-relaxed">
                Dear <span className="text-white font-semibold">{formData.name}</span>,
              </p>
              <p className="text-sm text-charcoal-300 font-light leading-relaxed">
                We are delighted to confirm your dining table has been safely registered in our books for <span className="text-gold-400 font-medium">{formData.date}</span> at <span className="text-gold-400 font-medium">{formData.timeSlot}</span>. Your party of <span className="text-gold-400 font-medium">{formData.guests} guests</span> will be seated in our premium <span className="text-white font-medium uppercase tracking-wider text-xs">{formData.seatingPreference.replace('-', ' ')}</span>, hosted by a dedicated station captain.
              </p>
              {formData.specialRequests && (
                <div className="bg-charcoal-950 p-4 rounded-sm border border-charcoal-800 text-xs">
                  <span className="text-gold-500 uppercase font-bold tracking-widest block mb-1">Declared Special Requests:</span>
                  <span className="text-charcoal-300 font-light italic">"{formData.specialRequests}"</span>
                </div>
              )}
            </div>

            {/* Advisory rules for luxury dining */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-charcoal-400">
              <div className="space-y-2 border-l border-gold-500/30 pl-4">
                <h4 className="text-white font-semibold uppercase tracking-wider">Smart Elegant Dress Code</h4>
                <p className="font-light leading-relaxed">
                  We kindly request collared shirts, tailored suits, or elegant evening wear. Casual footwear, athletic garments, and caps are prohibited.
                </p>
              </div>
              <div className="space-y-2 border-l border-gold-500/30 pl-4">
                <h4 className="text-white font-semibold uppercase tracking-wider">Arrival &amp; Retention</h4>
                <p className="font-light leading-relaxed">
                  Tables are reserved for 2 hours and 30 minutes. We retain your table for a maximum of 15 minutes past the scheduled booking.
                </p>
              </div>
            </div>

            <div className="pt-6 text-center">
              <button
                onClick={() => {
                  setIsBooked(false);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    date: '',
                    timeSlot: '18:00',
                    guests: '2',
                    seatingPreference: 'main-salon',
                    specialRequests: '',
                    allergiesDeclared: false
                  });
                }}
                className="bg-charcoal-950 border border-gold-500/20 text-cream hover:border-gold-500 hover:text-gold-500 px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer"
              >
                Create Another Booking
              </button>
            </div>

          </div>
        ) : (
          /* Normal Reservation Form Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-charcoal-900/40 border border-charcoal-900 p-8 sm:p-10 rounded-sm">
              <h2 className="font-serif text-2xl text-white font-bold tracking-tight mb-8">
                Secured Booking Ledger
              </h2>

              <form onSubmit={handleSubmitBooking} className="space-y-6" id="reservation-form">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-name">
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Julian Vance"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-email">
                      Email Address *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. julian@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-phone">
                      Contact Phone *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. (310) 555-8822"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>

                  {/* Date field */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-date">
                      Reservation Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Time slot picker */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-time">
                      Preferred Time Slot *
                    </label>
                    <select
                      id="res-time"
                      name="timeSlot"
                      required
                      value={formData.timeSlot}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0 appearance-none"
                    >
                      {timeSlots.map(time => (
                        <option key={time} value={time} className="bg-charcoal-950 text-white">
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Guest count */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-guests">
                      Guest Count (Party) *
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      required
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0 appearance-none"
                    >
                      {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '7 Guests', '8 Guests'].map((gOption, idx) => (
                        <option key={idx} value={String(idx + 1)} className="bg-charcoal-950 text-white">
                          {gOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Seating preference */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-seating">
                    Preferred Seating Ambiance
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id="res-seating">
                    {[
                      { id: 'main-salon', label: 'Main Crystal Salon' },
                      { id: 'sommelier-cellar', label: 'Sommelier’s Cellar' },
                      { id: 'garden-terrace', label: 'Jasmine Garden Terrace' }
                    ].map(seating => (
                      <label
                        key={seating.id}
                        className={`border rounded-sm p-3.5 text-center cursor-pointer select-none transition-all flex flex-col items-center justify-center gap-1.5 ${
                          formData.seatingPreference === seating.id
                            ? 'border-gold-500 bg-gold-500/5 text-gold-400 font-medium'
                            : 'border-charcoal-800 bg-charcoal-950 hover:border-charcoal-700 text-charcoal-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="seatingPreference"
                          value={seating.id}
                          checked={formData.seatingPreference === seating.id}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <span className="text-xs uppercase tracking-wider">{seating.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Special requests field */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="res-requests">
                    Special Accommodations / Requests
                  </label>
                  <textarea
                    id="res-requests"
                    name="specialRequests"
                    rows={3}
                    placeholder="e.g. Dietary preferences, celebratory milestones, severe allergies..."
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0 resize-none"
                  />
                </div>

                {/* Severe allergy check */}
                <label className="flex items-start gap-3 select-none cursor-pointer group">
                  <input
                    type="checkbox"
                    name="allergiesDeclared"
                    checked={formData.allergiesDeclared}
                    onChange={handleCheckboxChange}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded-xs border shrink-0 transition-all mt-0.5 relative ${
                    formData.allergiesDeclared 
                      ? 'bg-gold-500 border-gold-500' 
                      : 'border-charcoal-700 bg-charcoal-950 group-hover:border-gold-500/30'
                  }`}>
                    {formData.allergiesDeclared && <CheckIcon />}
                  </div>
                  <div className="text-xs text-charcoal-400 leading-relaxed font-light group-hover:text-charcoal-300 transition-colors">
                    I declare that my dining party has read the severe allergy protocols and will contact Guest Relations in case of extreme medical restrictions.
                  </div>
                </label>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase py-4 transition-all cursor-pointer flex items-center justify-center gap-2 rounded-none"
                  >
                    <BookOpen size={14} className="stroke-[2.5px]" />
                    Secure Table Reservation
                  </button>
                </div>

              </form>
            </div>

            {/* Contact sidebar column */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Contact Card */}
              <div className="bg-charcoal-900/40 border border-charcoal-900 p-8 rounded-sm space-y-6">
                <h3 className="font-serif text-lg text-white font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  Guest Relations Desk
                </h3>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  For immediate assistance with high-profile bookings, full buyouts, bespoke tasting flights, or private chef dining requests, please reach out to our concierge team directly.
                </p>

                <div className="space-y-4 text-xs text-charcoal-300">
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="text-gold-500" />
                    <span className="font-mono">(310) 555-8822</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={15} className="text-gold-500" />
                    <span className="font-mono">concierge@aureliusfood.com</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="text-gold-500 shrink-0 mt-0.5" />
                    <span>
                      9420 Wilshire Blvd, <br />
                      Beverly Hills, CA 90212
                    </span>
                  </div>
                </div>
              </div>

              {/* Styled advisory card */}
              <div className="bg-gradient-to-br from-charcoal-900 to-[#121212] border border-gold-500/15 p-8 rounded-sm space-y-4 relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 text-gold-500/5 font-serif text-8xl pointer-events-none select-none">
                  A
                </div>
                <div className="flex items-center gap-2 text-gold-500">
                  <Sparkles size={16} />
                  <span className="text-xs font-mono uppercase tracking-widest font-semibold">Important Notes</span>
                </div>
                <h4 className="font-serif text-sm text-white font-bold">The Aurelius Guarantee</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  Every booking is backed by our direct ingredient allocation guarantee. Your prime proteins, live seafood, and seasonal truffles are reserved directly at the farms upon successful confirmation of your reservation slot.
                </p>
              </div>

              {/* Map embed replacement placeholder */}
              <div className="aspect-[16/10] rounded-sm overflow-hidden border border-charcoal-900 bg-charcoal-900 shadow-md relative group">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
                  alt="Aurelius food storefront locator"
                  className="w-full h-full object-cover filter brightness-[0.35]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs">
                  <p className="text-white font-semibold">Beverly Hills Salon</p>
                  <p className="text-charcoal-400 text-[11px]">Ample secure valet parking available at main suites entrance.</p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 4. Luxury Salons & Dining Spaces */}
        <div className="mt-24 border-t border-charcoal-900 pt-20">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Environments</span>
            <h3 className="font-serif text-3xl text-white font-bold">Select Your Atmosphere</h3>
            <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-charcoal-900/30 border border-charcoal-900 rounded-none overflow-hidden hover:border-gold-500/20 transition-all flex flex-col justify-between group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
                  alt="Main dining room"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-3 flex-grow">
                <h4 className="font-serif text-base text-white font-bold">The Main Crystal Salon</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  Bathed in Amber candle glows and grand crystal installations. Excellent for romantic dates, family celebrations, and tasting our signature fusion street creations.
                </p>
              </div>
            </div>

            <div className="bg-charcoal-900/30 border border-charcoal-900 rounded-none overflow-hidden hover:border-gold-500/20 transition-all flex flex-col justify-between group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800"
                  alt="Fireplace Terrace"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-3 flex-grow">
                <h4 className="font-serif text-base text-white font-bold">The Private Garden Terrace</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  An open-air glass dome sanctuary surrounded by fresh blooming jasmine columns and cozy wood-fireplaces. Elegant, relaxing, and airy.
                </p>
              </div>
            </div>

            <div className="bg-charcoal-900/30 border border-charcoal-900 rounded-none overflow-hidden hover:border-gold-500/20 transition-all flex flex-col justify-between group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800"
                  alt="Sommeliers Cellar"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-3 flex-grow">
                <h4 className="font-serif text-base text-white font-bold">The Sommelier’s Vault</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  Intimate stone cellar tables seated directly amidst our 12,000 vintage collection. Hosted with dedicated vintage pairings and personal masterclass lectures.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Booking Etiquette & Policies */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="bg-charcoal-900/20 border border-charcoal-900 p-8 sm:p-12 rounded-none max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-500">The Code</span>
              <h3 className="font-serif text-2xl text-white font-bold">Reservation Etiquette</h3>
              <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-light text-charcoal-400 leading-relaxed">
              <div className="space-y-2">
                <h4 className="text-white font-serif text-sm font-semibold uppercase tracking-wider">I. Dress Protocol</h4>
                <p>
                  To secure our elegant environment, we require a Smart Elegant dress standard. Collared shirts, sports blazers, elegant dresses, and polished leather shoes are highly encouraged. Please avoid sportswear, caps, and casual slides.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-serif text-sm font-semibold uppercase tracking-wider">II. Late Arrivals</h4>
                <p>
                  Reservations are held for exactly 15 minutes past your scheduled slot. If you are delayed, please contact our captain. Beyond 15 minutes, your table may be allocated to guests on our high-priority waiting queue.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-serif text-sm font-semibold uppercase tracking-wider">III. Dietary Mandates</h4>
                <p>
                  Severe medical allergies must be declared at least 24 hours prior to your dining session. This permits Chef Mercer to re-source specific organic ingredients and customize your tasting sequence flawlessly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Interactive Seat Layout Selector */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Visual Placement</span>
              <h3 className="font-serif text-2xl text-white font-bold">Interactive Floorplan Preview</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Visualize where you will be seated. Every table in our salon is spaced exactly 2.5 meters apart to secure your privacy, acoustic sanity, and room to appreciate tableside presentations.
              </p>
              <div className="space-y-3.5 text-xs text-charcoal-300">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-gold-500 border border-gold-400 rounded-none shrink-0" />
                  <span>Golden Booths (Tables 1 - 6, ideal for couples)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-charcoal-800 border border-charcoal-700 rounded-none shrink-0" />
                  <span>Grand Fireplace Circles (Tables 7 - 12, ideal for parties of 4 - 6)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-[#1e293b] border border-[#334155] rounded-none shrink-0" />
                  <span>Piano-Side Alcovs (Tables 13 - 18, high acoustic luxury)</span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              {/* Seating Map Mock Render */}
              <div className="bg-charcoal-950 border border-charcoal-900 p-8 rounded-none text-center space-y-6 relative overflow-hidden">
                <span className="absolute top-3 left-3 text-[8px] font-mono uppercase tracking-widest text-charcoal-500">Stage Stage Area</span>
                <div className="w-24 h-4 bg-gold-500/10 border border-gold-500/20 mx-auto rounded-none text-[8px] font-mono text-gold-400 flex items-center justify-center uppercase tracking-widest">
                  Grand Piano Stage
                </div>
                
                {/* Visual table grid mock */}
                <div className="grid grid-cols-4 gap-4 py-4 max-w-sm mx-auto">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={i}
                      className={`aspect-square border flex flex-col items-center justify-center text-[10px] font-mono transition-colors cursor-pointer ${
                        i % 3 === 0
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400'
                          : 'bg-charcoal-900 border-charcoal-800 text-charcoal-500 hover:border-gold-500/30'
                      }`}
                    >
                      <span className="font-bold">T-{i+1}</span>
                      <span className="text-[7px] text-charcoal-500 uppercase">{i % 3 === 0 ? 'Res' : 'Free'}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-[10px] text-charcoal-500 font-mono">
                  *Table layouts are subject to minor modifications during special live band banquet cycles.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Guest Experience Accoutrements */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 bg-charcoal-950/20 -mx-4 px-4 sm:-mx-8 sm:px-8 py-16">
          <div className="max-w-5xl mx-auto text-center space-y-4 mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Bespoke Curation</span>
            <h3 className="font-serif text-3xl text-white font-bold">Personalized Luxury Accoutrements</h3>
            <p className="text-xs text-charcoal-400 max-w-xl mx-auto font-light">
              Make your dining chronicle unforgettable. Contact our concierge team to add tailored, off-menu details prior to your arrival.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3 rounded-none hover:border-gold-500/15 transition-all text-center">
              <div className="text-gold-500 text-lg font-serif font-bold">01</div>
              <h4 className="text-xs font-mono text-gold-500 uppercase tracking-wider font-bold">Embossed Souvenir Menus</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Secure leather-bound, gold-embossed dinner schedules printed with customized messages or names to keep as a beautiful token of the evening.
              </p>
            </div>
            <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3 rounded-none hover:border-gold-500/15 transition-all text-center">
              <div className="text-gold-500 text-lg font-serif font-bold">02</div>
              <h4 className="text-xs font-mono text-gold-500 uppercase tracking-wider font-bold">Tableside Portrait Session</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Request our staff curator to take professional digital portraits of your party under our customized 2700K ambient candle stands.
              </p>
            </div>
            <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3 rounded-none hover:border-gold-500/15 transition-all text-center">
              <div className="text-gold-500 text-lg font-serif font-bold">03</div>
              <h4 className="text-xs font-mono text-gold-500 uppercase tracking-wider font-bold">Dedicated Florist Setup</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Collaborate with our in-house florists to arrange stunning wild jasmine arches or crimson roses on your assigned table prior to seating.
              </p>
            </div>
          </div>
        </div>

        {/* 8. Real-time Seating Availability Tracker */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 pb-10">
          <div className="bg-charcoal-950 border border-charcoal-900 p-8 rounded-none max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between border-b border-charcoal-900 pb-4">
              <div>
                <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest">Live Desk Status</span>
                <h4 className="font-serif text-lg text-white font-bold">Upcoming Seating Indicators</h4>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono uppercase tracking-widest animate-pulse">
                • Active Updates
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-4 border border-charcoal-900 bg-charcoal-900/10">
                <p className="text-[10px] font-mono text-charcoal-500 uppercase">Thursday (Tonight)</p>
                <p className="text-xs text-rose-500 font-bold mt-1 uppercase tracking-wider">Fully Booked</p>
              </div>
              <div className="p-4 border border-charcoal-900 bg-charcoal-900/10">
                <p className="text-[10px] font-mono text-charcoal-500 uppercase">Friday</p>
                <p className="text-xs text-rose-500 font-bold mt-1 uppercase tracking-wider">Fully Booked</p>
              </div>
              <div className="p-4 border border-charcoal-900 bg-charcoal-900/10">
                <p className="text-[10px] font-mono text-charcoal-500 uppercase">Saturday</p>
                <p className="text-xs text-amber-500 font-bold mt-1 uppercase tracking-wider">2 Slots Left</p>
              </div>
              <div className="p-4 border border-charcoal-900 bg-charcoal-900/10">
                <p className="text-[10px] font-mono text-charcoal-500 uppercase">Sunday</p>
                <p className="text-xs text-emerald-500 font-bold mt-1 uppercase tracking-wider">Slots Free</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}

// Checkmark SVG inside checkbox
function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className="text-charcoal-950 stroke-[3.5px] w-3 h-3 absolute inset-0 m-auto"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}
