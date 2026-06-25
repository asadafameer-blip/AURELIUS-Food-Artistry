import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ShieldCheck, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSent(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <PageTransition>
      {/* Contact Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1600"
            alt="Contact background decoration"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Concierge Desk</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Connect With Us
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Reach our dining hosts, media agents, or event curators. We are here to accommodate your finest desires.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Column (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-8 rounded-sm space-y-6">
              <h2 className="font-serif text-xl text-white font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                Salon Information
              </h2>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                For prompt replies, call the front house captain directly. For feedback, reservations, or career inquiries, submit a ticket.
              </p>

              <div className="space-y-6 text-sm text-charcoal-300">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm border border-charcoal-800 bg-charcoal-950 flex items-center justify-center text-gold-500 shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-1">Our Location</h4>
                    <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                      9420 Wilshire Blvd, Beverly Hills, CA 90212
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm border border-charcoal-800 bg-charcoal-950 flex items-center justify-center text-gold-500 shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-1">Concierge Line</h4>
                    <p className="text-xs text-charcoal-400 font-mono font-light leading-relaxed">
                      (310) 555-8822
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm border border-charcoal-800 bg-charcoal-950 flex items-center justify-center text-gold-500 shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-1">Inquiries Desk</h4>
                    <p className="text-xs text-charcoal-400 font-mono font-light leading-relaxed">
                      concierge@aureliusfood.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service hours widget */}
            <div className="bg-gradient-to-br from-charcoal-900 to-[#121212] border border-charcoal-900 p-8 rounded-sm space-y-5">
              <h3 className="font-serif text-sm text-white font-bold flex items-center gap-2">
                <Clock size={16} className="text-gold-500" />
                Service Timeline
              </h3>
              <div className="space-y-2 text-xs text-charcoal-400">
                <div className="flex justify-between py-1 border-b border-charcoal-800/40">
                  <span>Tuesday - Thursday</span>
                  <span className="font-mono text-white">5:00 PM - 10:30 PM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-charcoal-800/40">
                  <span>Friday - Sunday</span>
                  <span className="font-mono text-white">4:30 PM - 11:30 PM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-charcoal-800/40">
                  <span>Monday (Culinary Lab)</span>
                  <span className="text-gold-400 font-medium font-serif italic">Private Foraging</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column (Right) */}
          <div className="lg:col-span-7">
            {isSent ? (
              <div className="bg-charcoal-900/40 border border-gold-500/20 p-8 sm:p-12 rounded-sm text-center space-y-4" id="contact-success-state">
                <div className="w-12 h-12 bg-gold-500/10 border border-gold-500 rounded-full flex items-center justify-center mx-auto text-gold-500">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-serif text-xl text-white font-bold">Message Transmitted</h3>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light max-w-sm mx-auto">
                  Your inquiry has successfully reached our concierge ledger. Our host captain will review and reply within 12 business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setIsSent(false)}
                    className="bg-charcoal-950 border border-charcoal-800 hover:border-gold-500/30 text-charcoal-400 hover:text-gold-400 px-6 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-charcoal-900/40 border border-charcoal-900 p-8 sm:p-10 rounded-sm">
                <h2 className="font-serif text-2xl text-white font-bold tracking-tight mb-8">
                  Direct Inquiries Ledger
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="contact-name">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Elizabeth Montgomery"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="contact-email">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. elizabeth@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="contact-subject">
                      Subject Matter
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder="e.g. Media inquiry, private degustation flight, allergen query..."
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="contact-msg">
                      Message Body *
                    </label>
                    <textarea
                      id="contact-msg"
                      name="message"
                      required
                      rows={5}
                      placeholder="Share your requirements or thoughts in detail..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-0 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase py-4 transition-all duration-300 rounded-none cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Send size={14} className="stroke-[2.5px]" />
                      Transmit Message
                    </button>
                  </div>

                </form>
              </div>
            )}
          </div>

        </div>

        {/* 4. Weekly Operational Hours & Schedule */}
        <div className="mt-24 border-t border-charcoal-900 pt-20 bg-charcoal-950/25 -mx-4 px-4 sm:-mx-8 sm:px-8 py-16">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-500">The Schedule</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold">Hours of Operation</h3>
              <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-xs">
              <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3">
                <h4 className="text-white font-serif text-sm font-semibold uppercase tracking-wider">Main Dining Salon</h4>
                <p className="text-charcoal-400 font-mono font-light leading-relaxed">
                  Monday — Sunday <br />
                  17:30 — 22:30 <br />
                  <span className="text-charcoal-500 text-[10px]">*Last seating at 21:30</span>
                </p>
              </div>
              <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3">
                <h4 className="text-white font-serif text-sm font-semibold uppercase tracking-wider">Lounge &amp; Fireplace Bar</h4>
                <p className="text-charcoal-400 font-mono font-light leading-relaxed">
                  Thursday — Saturday <br />
                  17:00 — Midnight <br />
                  <span className="text-charcoal-500 text-[10px]">*Tasting snacks until 23:00</span>
                </p>
              </div>
              <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3">
                <h4 className="text-white font-serif text-sm font-semibold uppercase tracking-wider">Concierge Helpdesk</h4>
                <p className="text-charcoal-400 font-mono font-light leading-relaxed">
                  Daily telephone hours <br />
                  10:00 — 18:00 <br />
                  <span className="text-charcoal-500 text-[10px]">*Email desk online 24/7</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Interactive Location Map Description */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Location</span>
              <h3 className="font-serif text-2xl text-white font-bold">Directions &amp; Navigation</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                We are situated in the heart of Beverly Hills, inside the prestigious Wilshire Boulevard block. Our suites are accessible via the secure private lobby elevator.
              </p>
              <div className="space-y-3.5 text-xs text-charcoal-300 font-light">
                <p>• <strong>From LAX Airport:</strong> Take the I-405 N to Santa Monica Blvd, turn right onto Wilshire Blvd. (Approx. 25 minutes)</p>
                <p>• <strong>From Downtown LA:</strong> Head west on Wilshire Blvd directly to our suites. (Approx. 20 minutes)</p>
                <p>• <strong>Helipad Arrivals:</strong> Private helicopter landings can be arranged via our Beverly Center rooftop partner. (Contact concierge desk 48 hours prior)</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/9] border border-charcoal-900 bg-charcoal-950 rounded-none overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                  alt="City Map placeholder"
                  className="w-full h-full object-cover filter brightness-[0.25] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold">Aurelius Wilshire Block</h4>
                    <p className="text-[10px] text-charcoal-500">Beverly Hills, CA 90212</p>
                  </div>
                  <span className="text-[10px] font-mono text-gold-500 bg-gold-500/5 border border-gold-500/20 px-3 py-1">
                    Biometric Ingress Security
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Elite Valet Parking & Chauffeur Services */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 lg:order-2">
              <div className="aspect-[16/9] border border-charcoal-900 bg-charcoal-950 rounded-none overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800"
                  alt="Valet vehicle"
                  className="w-full h-full object-cover filter brightness-[0.3] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-1 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Arrival Luxuries</span>
              <h3 className="font-serif text-2xl text-white font-bold">Secure Valet &amp; Private Drivers</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                We understand that your peace of mind begins before you cross our thresholds. Aurelius offers a highly secure, private valet service supervised by certified security guards.
              </p>
              <div className="space-y-2 text-xs text-charcoal-300 font-light">
                <p>• Complimentary professional valet parking for all reserved salon dinner patrons</p>
                <p>• Covered underground bays protecting vehicles from elements and onlookers</p>
                <p>• Private secure chauffeur drop-off points with direct elevator entrance lobby keys</p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Media Relations & Press Access */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 max-w-5xl mx-auto text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Publicity Ledger</span>
          <h3 className="font-serif text-3xl text-white font-bold">Media &amp; Press Relations</h3>
          <p className="text-xs text-charcoal-400 max-w-xl mx-auto leading-relaxed font-light">
            Are you a culinary writer, photographer, or travel critic looking to review the Aurelius Lahore-Beverly Hills fusion gastronomy project? Reach out to our public relations desk to request an authorized press folder, high-fidelity media files, or schedule exclusive interviews with Chef Mercer.
          </p>
          <div className="pt-2">
            <a
              href="mailto:press@aureliusfood.com"
              className="text-xs font-mono text-gold-500 hover:text-gold-300 transition-colors font-bold border border-gold-500/25 bg-gold-500/3 hover:bg-gold-500/5 px-6 py-3 rounded-none inline-block"
            >
              press@aureliusfood.com
            </a>
          </div>
        </div>

        {/* 8. Corporate Private Catering Box Inquiries */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 pb-10">
          <div className="bg-charcoal-900/40 border border-gold-500/10 p-8 sm:p-12 rounded-none text-center max-w-4xl mx-auto space-y-5">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Bespoke Catering</span>
            <h3 className="font-serif text-2xl text-white font-bold">Sovereign Box Catering Requests</h3>
            <p className="text-xs text-charcoal-400 leading-relaxed font-light">
              Want to request custom-arranged, high-end bento packs featuring our Pakistani fast-food and fusion items for bulk office orders or private parties? Contact our external banquet captains directly at <span className="text-gold-500 font-mono">catering@aureliusfood.com</span>. We will arrange customized thermal transportation and professional servers for your event.
            </p>
            <div className="w-12 h-[1px] bg-gold-500 mx-auto" />
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
