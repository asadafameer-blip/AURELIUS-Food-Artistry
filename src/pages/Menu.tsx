import React, { useState, useMemo } from 'react';
import { Award, Info, Sparkles, SlidersHorizontal, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { MENU_ITEMS } from '../data';
import StarRating from '../components/StarRating';

export default function Menu() {
  const [activeTab, setActiveTab] = useState<'all' | 'starters' | 'mains' | 'desserts' | 'drinks'>('all');
  const [onlyVegan, setOnlyVegan] = useState(false);
  const [onlyGlutenFree, setOnlyGlutenFree] = useState(false);

  // Tabs structure
  const tabs = [
    { id: 'all', name: 'Full Degustation' },
    { id: 'starters', name: 'Starters & Anticlass' },
    { id: 'mains', name: 'Master Mains' },
    { id: 'desserts', name: 'Symphony Desserts' },
    { id: 'drinks', name: 'Nectars & Spirits' }
  ];

  // Memoized filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // 1. Category check
      if (activeTab !== 'all' && item.category !== activeTab) {
        return false;
      }
      // 2. Vegan checkbox check
      if (onlyVegan && !item.isVegan) {
        return false;
      }
      // 3. Gluten free check
      if (onlyGlutenFree && !item.isGlutenFree) {
        return false;
      }
      return true;
    });
  }, [activeTab, onlyVegan, onlyGlutenFree]);

  return (
    <PageTransition>
      {/* Menu Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        {/* Background photo of gourmet plate decoration */}
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1600"
            alt="Menu background decoration"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Culinary Map</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Our Degustation Menu
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Every dish is designed to challenge boundaries. Choose your chapters carefully as you compose your dining epic.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Filter Controls & Dietary Badges Section */}
        <div className="flex flex-col gap-6 items-center border-b border-charcoal-900 pb-10 mb-12">
          {/* Tab buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-charcoal-900/40 p-1.5 border border-charcoal-800 rounded-sm w-full max-w-3xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-xs uppercase tracking-widest rounded-none transition-all cursor-pointer font-bold ${
                  activeTab === tab.id
                    ? 'bg-gold-500 text-charcoal-950 shadow-md shadow-gold-500/5'
                    : 'text-cream/70 hover:text-gold-500 hover:bg-charcoal-900/50'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Checkbox filters */}
          <div className="flex items-center gap-6 text-xs text-charcoal-300 font-mono">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={13} className="text-gold-500" />
              <span className="uppercase text-charcoal-400 font-semibold tracking-wider">Dietary Toggles:</span>
            </div>
            
            <label className="flex items-center gap-2 cursor-pointer select-none group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={onlyVegan}
                  onChange={(e) => setOnlyVegan(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-xs border transition-colors ${onlyVegan ? 'bg-gold-500 border-gold-500' : 'border-charcoal-700 bg-charcoal-950 group-hover:border-gold-500/40'}`}>
                  {onlyVegan && <Check size={12} className="text-charcoal-950 stroke-[3px] absolute inset-0 m-auto" />}
                </div>
              </div>
              <span className="group-hover:text-gold-300 transition-colors">Vegan Only (V)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={onlyGlutenFree}
                  onChange={(e) => setOnlyGlutenFree(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-xs border transition-colors ${onlyGlutenFree ? 'bg-gold-500 border-gold-500' : 'border-charcoal-700 bg-charcoal-950 group-hover:border-gold-500/40'}`}>
                  {onlyGlutenFree && <Check size={12} className="text-charcoal-950 stroke-[3px] absolute inset-0 m-auto" />}
                </div>
              </div>
              <span className="group-hover:text-gold-300 transition-colors">Gluten-Free Only (GF)</span>
            </label>
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-charcoal-900 rounded-sm">
            <Info size={32} className="text-gold-500/40 mx-auto mb-4" />
            <p className="text-base text-gold-100 font-serif italic">No matching delicacies found</p>
            <p className="text-xs text-charcoal-400 mt-2">
              Try adjusting your dietary filters or checking another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`menu-item-${item.id}`}
                className="bg-charcoal-900/40 border border-charcoal-900 rounded-sm overflow-hidden flex flex-col justify-between group gold-border-hover relative max-w-sm mx-auto w-full"
              >
                {/* Image & Badges */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 bg-charcoal-950/80 px-2.5 py-0.5 border border-charcoal-800 rounded-sm text-[9px] font-mono uppercase tracking-widest text-charcoal-400">
                    {item.category}
                  </div>

                  {/* Chef Special Ribbon */}
                  {item.isChefSpecial && (
                    <div className="absolute top-3 right-3 bg-gold-500 text-charcoal-950 text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm shadow-sm flex items-center gap-1">
                      <Sparkles size={10} />
                      <span>Chef Special</span>
                    </div>
                  )}
                </div>

                {/* Info and price */}
                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold text-white group-hover:text-gold-300 transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-serif text-base text-gold-500 font-bold shrink-0">
                        ${item.price}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                  {/* Tags & Rating */}
                  <div className="pt-4 border-t border-charcoal-900 flex items-center justify-between">
                    <div>
                      {item.rating ? (
                        <StarRating rating={item.rating} />
                      ) : (
                        <span className="text-[10px] font-mono text-charcoal-500 uppercase">Aurelius Curated</span>
                      )}
                    </div>
                    
                    <div className="flex gap-1.5">
                      {item.isVegan && (
                        <span
                          title="Vegan selection"
                          className="text-[9px] font-mono font-bold bg-emerald-500/5 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-sm"
                        >
                          V
                        </span>
                      )}
                      {item.isGlutenFree && (
                        <span
                          title="Gluten-Free selection"
                          className="text-[9px] font-mono font-bold bg-amber-500/5 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-sm"
                        >
                          GF
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Culinary Philosophy Banner */}
        <div className="mt-20 p-8 sm:p-12 bg-charcoal-900/30 border border-charcoal-900 rounded-sm flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2 text-gold-500">
              <Award size={18} />
              <span className="text-xs font-mono uppercase tracking-widest">Beverly Hills Standard</span>
            </div>
            <h3 className="font-serif text-xl text-white font-bold">Uncompromising Sourcing Policy</h3>
            <p className="text-xs text-charcoal-400 leading-relaxed font-light">
              We operate on a zero-artificial ingredient standard. Every egg is pasture-raised, all vegetables are harvested under certified biodynamic organic protocols, and seafood is hand-caught from sustainable deep water regions.
            </p>
          </div>
          <div className="text-xs font-mono text-gold-300 bg-gold-500/5 border border-gold-500/20 px-5 py-4 rounded-sm text-center md:text-left shrink-0">
            <p className="font-semibold uppercase tracking-wider text-gold-500 mb-1">Dietary Advisory</p>
            <p className="text-charcoal-400 max-w-xs text-[11px] leading-relaxed">
              Consuming raw shellfish or rare meats may increase health indices. Please notify your dining host of severe medical allergies.
            </p>
          </div>
        </div>

        {/* 5. The Caviar & Raw Shellfish Bar */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Cold Bar Luxury</span>
              <h3 className="font-serif text-2xl text-white font-bold">The Caviar &amp; Live Shellfish Hearth</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Indulge in our live raw station shucked tableside. Our bivalves are harvested sustainably from cold glacial bays and served over crushed hand-shaved sea ice, paired with dynamic citrus vinegars and freshly grated wasabi root.
              </p>
              <div className="space-y-3.5 text-[11px] text-charcoal-300 font-mono">
                <div className="flex justify-between border-b border-charcoal-900 pb-2">
                  <span>Royal Ossetra Caviar (30g)</span>
                  <span className="text-gold-500 font-bold">$180</span>
                </div>
                <div className="flex justify-between border-b border-charcoal-900 pb-2">
                  <span>Beluga Reserve Special (30g)</span>
                  <span className="text-gold-500 font-bold">$240</span>
                </div>
                <div className="flex justify-between border-b border-charcoal-900 pb-2">
                  <span>Pacific Kumamoto Oysters (6pc)</span>
                  <span className="text-gold-500 font-bold">$42</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-none border border-charcoal-900 shadow-xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800"
                  alt="Caviar &amp; Oyster presentation"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* 6. Curated Cellar Beverage Flights */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 bg-charcoal-950/20 -mx-4 px-4 sm:-mx-8 sm:px-8 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
              <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Nectar Orchestration</span>
                <h3 className="font-serif text-3xl text-white font-bold font-serif">Bespoke Beverage Pairings</h3>
                <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                  Elevate your dining experience with fluid pairings curated by Marcus Vance. We coordinate precise acidities, oak notes, and temperature bands to complement each chapter of your meal.
                </p>
              </div>
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-md aspect-[16/10] overflow-hidden rounded-none border border-charcoal-900 shadow-xl relative group">
                  <img
                    src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800"
                    alt="Curated Wine Cellar Selection"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-charcoal-950 border border-charcoal-900 p-6 text-center space-y-4 rounded-none hover:border-gold-500/20 transition-all max-w-sm mx-auto w-full">
                <h4 className="text-xs font-mono text-gold-500 uppercase tracking-widest font-bold">Prelude Flight</h4>
                <span className="text-white font-serif text-xl font-bold block">$75 / guest</span>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  A 3-tier sequence of refreshing sparkling botanical elixirs and dry whites, designed to stimulate the palate alongside our starters.
                </p>
              </div>
              <div className="bg-charcoal-950 border border-gold-500/20 p-6 text-center space-y-4 rounded-none hover:border-gold-500 transition-all shadow-lg relative max-w-sm mx-auto w-full">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-500 text-charcoal-950 text-[8px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-none">
                  Highly Recommended
                </span>
                <h4 className="text-xs font-mono text-gold-500 uppercase tracking-widest font-bold">Grand Odyssey</h4>
                <span className="text-white font-serif text-xl font-bold block">$120 / guest</span>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  A 5-tier orchestration of vintage reserves, matured Chablis, and rare wood-infused fruit distillates matching starters and mains.
                </p>
              </div>
              <div className="bg-charcoal-950 border border-charcoal-900 p-6 text-center space-y-4 rounded-none hover:border-gold-500/20 transition-all max-w-sm mx-auto w-full sm:col-span-2 lg:col-span-1">
                <h4 className="text-xs font-mono text-gold-500 uppercase tracking-widest font-bold">Sovereign Reserve</h4>
                <span className="text-white font-serif text-xl font-bold block">$195 / guest</span>
                <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                  Our ultimate cellar-level allocation. A 7-course pairing of rare, private vault Bordeaux and single-barrel malt spirits.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Culinary Masterclasses */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-none border border-charcoal-900 shadow-xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
                  alt="Cooking masterclass"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
              </div>
            </div>
            <div className="lg:col-span-6 lg:order-1 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Curated Academics</span>
              <h3 className="font-serif text-2xl text-white font-bold">Aurelius Degustation Masterclasses</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Join Chef Aurelius Mercer inside our active kitchen lab for an exclusive, highly limited 3-hour masterclass. Demystify the delicate science behind molecular plating, perfect protein temperatures, and our signature spice-infusion ratios.
              </p>
              <div className="space-y-2 text-xs text-charcoal-300 font-light">
                <p>• Every Sunday morning from 9:00 AM to 12:00 PM</p>
                <p>• Strictly limited to 6 guests per session for safety and focus</p>
                <p>• Includes a full tasting course with premium cellar wine flights</p>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => window.location.hash = '#/contact'}
                  className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-charcoal-950 text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-none transition-all cursor-pointer text-center"
                >
                  Inquire For Masterclass Admissions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 8. The Fusion Story: Lahore to Beverly Hills */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 pb-10">
          <div className="bg-charcoal-900/40 border border-gold-500/10 p-8 sm:p-12 rounded-none space-y-6 text-center max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Gastronomy Bridges</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold">The Art of Spiced Fusion</h3>
            <p className="text-xs sm:text-sm text-charcoal-400 leading-relaxed font-light">
              "Food is a universal conduit of soul and geography. By incorporating Pakistani fast-food and street-eats masterpieces—like the egg-washed Shami Bun Kabab and the coriander-laced Chapli Kabab—into the high-fashion aesthetics of Beverly Hills fine dining, we build a physical bridge between the vibrant street stands of Lahore and the Michelin-starred kitchens of California. Comfort, heritage, and luxury become one."
            </p>
            <div className="w-12 h-[1.5px] bg-gold-500 mx-auto" />
            <p className="text-xs font-serif italic text-gold-500">— Chef Aurelius Mercer &amp; Team</p>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
