import React, { useState } from 'react';
import { Mail, ArrowRight, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#0c0c0c] border-t border-gold-500/10 text-charcoal-300 font-sans relative overflow-hidden">
      {/* Decorative ambient gold glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-5" id="footer-col-brand">
            <div className="flex flex-col items-start cursor-pointer text-left" onClick={() => onNavigate('#/')}>
              <span className="font-serif text-2xl tracking-[0.2em] text-gold-500 font-bold">
                AURELIUS
              </span>
              <span className="text-[9px] font-sans tracking-[0.3em] text-cream/60 uppercase -mt-1">
                Food &amp; Artistry
              </span>
            </div>
            <p className="text-sm text-charcoal-400 leading-relaxed max-w-sm">
              Where gastronomy meets fine art. Every plate is curated with passion, precision, and the finest organic ingredients sourced globally.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {['instagram', 'facebook', 'twitter'].map((soc) => (
                <a
                  key={soc}
                  href={`https://${soc}.com/aureliusfood`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`footer-social-${soc}`}
                  className="w-9 h-9 rounded-sm border border-charcoal-800 flex items-center justify-center text-charcoal-400 hover:text-gold-500 hover:border-gold-500/30 transition-all duration-300 bg-charcoal-950 hover:scale-105"
                >
                  <span className="text-xs font-serif lowercase italic">@{soc[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-5" id="footer-col-links">
            <h3 className="font-serif text-sm tracking-wider uppercase text-white font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              Quick Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Our Tasting Menu', path: '#/menu' },
                { name: 'Philosophy & Culinary Team', path: '#/about' },
                { name: 'Private Events & buyouts', path: '#/events' },
                { name: 'Image & Interior Gallery', path: '#/gallery' },
                { name: 'Careers & Gastronomy Jobs', path: '#/careers' },
                { name: 'Frequently Asked Questions', path: '#/faq' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => onNavigate(link.path)}
                    className="hover:text-gold-400 transition-colors duration-200 text-left cursor-pointer flex items-center gap-1.5 group text-charcoal-400 hover:translate-x-1 transition-transform"
                  >
                    <ArrowRight size={12} className="text-gold-500/40 group-hover:text-gold-500 transition-colors" />
                    <span>{link.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div className="space-y-5" id="footer-col-hours">
            <h3 className="font-serif text-sm tracking-wider uppercase text-white font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              Hours &amp; Location
            </h3>
            <div className="space-y-3.5 text-sm text-charcoal-400">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-gold-500 mt-0.5 shrink-0" />
                <span>
                  9420 Wilshire Blvd, <br />
                  Beverly Hills, CA 90212
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-gold-500 shrink-0" />
                <span>(310) 555-8822</span>
              </div>
              <div className="flex items-start gap-2.5 pt-1 border-t border-charcoal-900">
                <Clock size={16} className="text-gold-500 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <p className="text-white font-medium">Dinner Service:</p>
                  <p className="text-xs">Tuesday - Thursday: 5:00 PM - 10:30 PM</p>
                  <p className="text-xs">Friday - Sunday: 4:30 PM - 11:30 PM</p>
                  <p className="text-xs text-gold-400 italic">Mondays: Closed for Culinary Lab</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter Inner Circle */}
          <div className="space-y-5" id="footer-col-news">
            <h3 className="font-serif text-sm tracking-wider uppercase text-white font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              The Inner Circle
            </h3>
            <p className="text-sm text-charcoal-400 leading-relaxed">
              Subscribe to receive exclusive invitations to high-profile wine pairings, private tastings, and seasonal degustation launches.
            </p>

            {isSubscribed ? (
              <div className="bg-gold-500/5 border border-gold-500/20 p-4 rounded-sm space-y-1.5" id="newsletter-success">
                <div className="flex items-center gap-2 text-gold-500 font-semibold text-sm">
                  <ShieldCheck size={16} className="shrink-0" />
                  <span>Subscription Approved</span>
                </div>
                <p className="text-xs text-charcoal-400">
                  Welcome to Aurelius. Check your inbox soon for your initial private invitation card.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2" id="newsletter-form">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-charcoal-950 border border-charcoal-800 text-sm text-white px-4 py-2.5 pr-12 focus:outline-none focus:border-gold-500/50 rounded-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-charcoal-950 rounded-sm transition-colors cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
                <span className="text-[10px] text-charcoal-500 font-mono">
                  We value privacy. Unsubscribe securely anytime.
                </span>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="mt-16 pt-8 border-t border-charcoal-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-500">
          <p>&copy; {currentYear} Aurelius Food &amp; Artistry. All luxury rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('#/privacy')} className="hover:text-gold-400 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('#/terms')} className="hover:text-gold-400 transition-colors cursor-pointer">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
