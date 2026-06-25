import React from 'react';
import { ShieldCheck, ArrowLeft, Sparkles, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Privacy() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 relative z-10 text-left space-y-10" id="privacy-policy-view">
        
        {/* Header */}
        <div className="space-y-4 border-b border-charcoal-900 pb-8">
          <div className="flex items-center gap-2 text-gold-500">
            <ShieldCheck size={18} />
            <span className="text-xs font-mono uppercase tracking-widest font-semibold">Regulatory Ledger</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-white font-extrabold tracking-tight">
            Privacy Policy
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
            At <span className="text-white font-medium">Aurelius Food</span>, we view your personal data with the same uncompromising precision as we do our ingredients. This privacy guidelines document outlines what details we record, how they are processed, and our strict security protocols.
          </p>

          <div className="space-y-2.5">
            <h3 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide">
              1. Information We Collect
            </h3>
            <p>
              When you interact with our table booking engine or place delivery order transactions, we record:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-charcoal-400 pl-4">
              <li>Identity indicators: Name, telephone coordinates, billing records.</li>
              <li>Gastronomy directives: Severe medical allergies, seating preferences, milestone anniversaries.</li>
              <li>Network traces: Cookie indices, viewport resolutions, referring channels.</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide">
              2. Sourcing &amp; Processing Mandates
            </h3>
            <p>
              We process details solely to accommodate table bookings, courier dispatchments, and elite newsletter invitations. We never rent, trade, or distribute your email coordinates to commercial third-party advertising companies. Your preferences are locked inside secure, encrypted database registers.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-sm sm:text-base text-white font-bold tracking-wide">
              3. Data Retention &amp; Rights
            </h3>
            <p>
              You hold the right to request full extraction or permanent erasing of your records from our servers. Please contact our Guest Relations desks at <span className="text-gold-400 font-mono font-medium">concierge@aureliusfood.com</span>, and your account index will be securely expunged within 3 business days.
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
