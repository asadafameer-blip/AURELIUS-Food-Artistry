import React from 'react';
import { ShieldCheck, Sparkles, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Terms() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 relative z-10 text-left space-y-10" id="terms-of-service-view">
        
        {/* Header */}
        <div className="space-y-4 border-b border-charcoal-900 pb-8">
          <div className="flex items-center gap-2 text-gold-500">
            <ShieldCheck size={18} />
            <span className="text-xs font-mono uppercase tracking-widest font-semibold">Regulatory Ledger</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-white font-extrabold tracking-tight">
            Terms of Service
          </h1>
          <div className="flex items-center gap-4 text-xs text-charcoal-500 font-mono">
            <span className="flex items-center gap-1">
              <Clock size={11} className="text-gold-500" />
              Effective: June 24, 2026
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-xs sm:text-sm text-charcoal-450 font-light leading-relaxed">
          
          <p>
            Welcome to the <span className="text-white font-medium">Aurelius Food &amp; Artistry</span> digital service. By accessing this web layout, placing food delivery dispatch requests, or booking fine-dining salon tables, you confirm your absolute alignment with these terms.
          </p>

          <div className="space-y-2.5">
            <h3 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide">
              1. Secured Reservation Guidelines
            </h3>
            <p>
              Due to our limited table counts and seasonal ingredient pre-allocation policies, a credit card guarantee is required for bookings. Cancellations or party size reductions must be filed at least 48 hours prior to service. No-shows or late cancellations will incur a reservation fee of $150 per guest.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide">
              2. Dress Code &amp; Etiquette
            </h3>
            <p>
              Our Beverly Hills Main Salon enforces a "Smart Elegant" dress code. Guest captains and floor management retain absolute sovereignty to refuse entrance to any patron dressing in casual apparel, sportswear, flip-flops, or baseball caps.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide">
              3. Dietary Responsibility Disclaimer
            </h3>
            <p>
              While our kitchen executes extreme care under severe medical dietary declarations, cross-contact or natural residue traces can occur. Guests with severe or life-threatening medical allergy indices are requested to declare them prior to ordering or contact our Guest Relations desk in advance.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-charcoal-900 flex justify-between items-center text-xs">
          <div className="flex items-center gap-1 text-charcoal-500 font-mono">
            <Sparkles size={11} className="text-gold-500" />
            <span>Aurelius Food &amp; Artistry Trust Protocol</span>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
