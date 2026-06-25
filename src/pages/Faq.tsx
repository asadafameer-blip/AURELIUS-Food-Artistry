import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, BookOpen, Info } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { FAQ_ITEMS } from '../data';

export default function Faq() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>('f1'); // Keep first open by default

  const toggleAccordion = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <PageTransition>
      {/* FAQ Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1600"
            alt="FAQ background decoration"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Lexicon</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Queries &amp; Etiquette
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Unveiling protocols on booking policies, severe food allergy adjustments, dress codes, and private banquet logistics.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 relative z-10 space-y-12">
        
        {/* Search Bar */}
        <div className="relative" id="faq-search-wrapper">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" size={16} />
          <input
            type="text"
            placeholder="Type your query (e.g., dress code, cancellations, burrata...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-charcoal-900/60 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm pl-12 pr-4 py-3.5 text-sm focus:outline-none font-sans"
          />
        </div>

        {/* Accordions */}
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-charcoal-900 rounded-sm">
            <Info size={28} className="text-gold-500/40 mx-auto mb-3" />
            <p className="text-sm text-gold-100 font-serif italic">No matching queries recorded</p>
            <p className="text-xs text-charcoal-400 mt-1">Try searching with simpler terms like 'dress' or 'cancel'.</p>
          </div>
        ) : (
          <div className="space-y-4" id="faq-accordions-group">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className="bg-charcoal-900/30 border border-charcoal-900 rounded-sm overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-charcoal-900/30 focus:outline-none transition-all cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-gold-500/60 block">
                        {faq.category}
                      </span>
                      <h3 className="font-serif text-sm sm:text-base text-white font-semibold leading-relaxed">
                        {faq.question}
                      </h3>
                    </div>
                    
                    <div className="text-gold-500 shrink-0">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>

                  {/* Accordion Content */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-[300px] border-t border-charcoal-900/40' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 py-5 text-xs sm:text-sm text-charcoal-400 leading-relaxed font-light">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Still Have Questions Box */}
        <div className="p-8 bg-charcoal-900/40 border border-charcoal-900 rounded-sm text-center space-y-4">
          <h3 className="font-serif text-lg text-white font-bold">Unresolved Ambiguities?</h3>
          <p className="text-xs text-charcoal-400 leading-relaxed max-w-sm mx-auto font-light">
            If your query remains unanswered, please consult our host captains directly via the Contact page or secure phone line.
          </p>
          <div className="pt-2">
            <span className="inline-block bg-charcoal-950 border border-charcoal-800 text-gold-500 font-mono text-xs px-5 py-2.5 rounded-sm">
              Concierge Line: (310) 555-8822
            </span>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
