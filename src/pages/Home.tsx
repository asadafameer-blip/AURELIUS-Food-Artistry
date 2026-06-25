import React from 'react';
import { Calendar, ArrowRight, Instagram, Star, Award, ShieldCheck, Heart } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StarRating from '../components/StarRating';
import { MENU_ITEMS, TESTIMONIALS } from '../data';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const featuredDishes = MENU_ITEMS.filter(item => item.isChefSpecial);
  
  const instagramFeed = [
    { id: 'i1', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400', tag: 'A4 Miyazaki Wagyu Steak' },
    { id: 'i2', url: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=400', tag: 'Valrhona Chocolate Orb Melt' },
    { id: 'i3', url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=400', tag: 'Fresh Forest Truffle Tagliolini' },
    { id: 'i4', url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400', tag: 'Private Sommelier Wine Selection' },
    { id: 'i5', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400', tag: 'Dinner Salon Candlelight' },
    { id: 'i6', url: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=400', tag: 'Pan-Seared Saffron Scallops' }
  ];

  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <section id="hero-section" className="relative h-[90vh] min-h-[600px] flex items-center justify-center -mt-24 overflow-hidden">
        {/* Dark Background Food Image with Luxury Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1920"
            alt="Upscale dining ambiance background"
            className="w-full h-full object-cover scale-105 filter brightness-[0.25] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-transparent to-charcoal-950/80" />
        </div>

        {/* Ambient Subtle Gold Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 text-[11px] uppercase tracking-[0.25em] text-gold-400 font-mono">
            <Award size={12} className="stroke-[2px]" />
            <span>Michelin Accredited &amp; Awarded</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold text-cream tracking-tight leading-none max-w-4xl">
            Where Flavor <br />
            <span className="text-gold-500 italic font-medium">
              Meets Artistry
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-cream/80 tracking-wide font-sans max-w-2xl font-light">
            An unforgettable sensory dining adventure curated in the heart of Beverly Hills. Experience high-end modern gastronomy inspired by heritage ingredients and visual majesty.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 w-full max-w-xs sm:max-w-none">
            <button
              onClick={() => onNavigate('#/menu')}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase py-4 px-8 transition-all cursor-pointer flex items-center justify-center gap-2 rounded-none"
            >
              Explore Our Menu
              <ArrowRight size={13} className="stroke-[2.5px]" />
            </button>
            <button
              onClick={() => onNavigate('#/reservation')}
              className="w-full sm:w-auto border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black font-bold text-[11px] tracking-widest uppercase py-4 px-8 transition-all cursor-pointer flex items-center justify-center gap-2 rounded-none"
            >
              <Calendar size={13} />
              Reserve A Table
            </button>
          </div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
          <span className="text-[10px] font-mono tracking-widest uppercase text-charcoal-400">Scroll down</span>
          <div className="w-[1.5px] h-8 bg-gradient-to-b from-gold-500 to-transparent animate-bounce" />
        </div>
      </section>

      {/* 2. Philosophy / About Snippet */}
      <section id="philosophy-section" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Sensation</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-tight">
                Crafting Culinary Landscapes
              </h2>
            </div>
            
            <div className="border-l-2 border-gold-500 pl-6 py-2 space-y-4">
              <p className="text-base text-gold-100 font-serif italic leading-relaxed">
                "A dish should not only satisfy the palate, it must captivate the eyes, transport the mind, and write an unforgettable memory on the soul."
              </p>
              <span className="block text-xs font-mono uppercase tracking-widest text-gold-400">
                — Chef Aurelius Mercer
              </span>
            </div>

            <p className="text-sm text-charcoal-400 leading-relaxed font-light">
              We focus heavily on the relationship between ingredients and landscape. Sourcing hand-dived scallops from frozen seas, truffles from secret oak-forest orchards, and volcanic wines from rolling hills, we craft tasting experiences that honor the natural architectures of flavor.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('#/about')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-500 hover:text-gold-300 transition-colors cursor-pointer group"
              >
                <span>Read Our Full Story</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-charcoal-800 shadow-2xl relative group">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1000"
                alt="Chef arranging micro greens on high-end cuisine"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal-950/10 pointer-events-none" />
              {/* Gold corners */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-gold-500/60" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-gold-500/60" />
            </div>
            
            {/* Overlay statistics box */}
            <div className="absolute -bottom-6 -left-6 bg-charcoal-900 border border-gold-500/20 p-5 rounded-sm shadow-xl hidden sm:flex items-center gap-4 max-w-xs">
              <span className="font-serif text-4xl text-gold-500 font-bold">14+</span>
              <div className="text-xs text-charcoal-300 uppercase tracking-widest font-mono">
                Bespoke Seasonal Menu Cycles Created
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Featured Masterpieces */}
      <section id="featured-dishes-section" className="py-24 bg-charcoal-900/40 border-y border-charcoal-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Signature Plates</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-tight">
              Seasonal Culinary Showpieces
            </h2>
            <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.slice(0, 3).map((item) => (
              <div
                key={item.id}
                id={`featured-card-${item.id}`}
                className="bg-charcoal-900/60 border border-charcoal-800 rounded-sm overflow-hidden flex flex-col justify-between group gold-border-hover"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-charcoal-950/80 border border-gold-500/20 px-2.5 py-1 text-[9px] font-mono uppercase text-gold-400 tracking-widest rounded-sm">
                    Chef's Recommendation
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base text-white group-hover:text-gold-300 transition-colors font-medium">
                        {item.name}
                      </h3>
                      <span className="font-serif text-base text-gold-500 font-semibold shrink-0">
                        ${item.price}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-400 leading-relaxed font-light line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-charcoal-800/60 flex items-center justify-between">
                    {item.rating && <StarRating rating={item.rating} />}
                    <div className="flex gap-1">
                      {item.isVegan && (
                        <span className="text-[9px] font-mono border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 rounded-sm">
                          V
                        </span>
                      )}
                      {item.isGlutenFree && (
                        <span className="text-[9px] font-mono border border-amber-500/30 text-amber-400 px-1.5 py-0.5 rounded-sm">
                          GF
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('#/menu')}
              className="bg-charcoal-950 border border-gold-500/30 hover:border-gold-500 text-gold-400 hover:text-gold-300 text-xs font-semibold uppercase tracking-widest py-3 px-8 rounded-sm hover:bg-gold-500/5 transition-all cursor-pointer"
            >
              View the Full Degustation Menu
            </button>
          </div>

        </div>
      </section>

      {/* 4. Chef's Special Horizontal Scroll Carousel */}
      <section id="chef-specials" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Elite Craft</span>
            <h2 className="font-serif text-3xl text-white font-bold tracking-tight">
              Rare &amp; Limited Gastronomy
            </h2>
          </div>
          <button
            onClick={() => onNavigate('#/reservation')}
            className="text-xs uppercase tracking-widest text-gold-500 hover:text-gold-300 transition-colors font-semibold flex items-center gap-1.5 group cursor-pointer"
          >
            <span>Reserve For Tonight</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Scroll container */}
        <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-thin scrollbar-thumb-charcoal-800 scrollbar-track-transparent">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] sm:min-w-[340px] max-w-[340px] bg-charcoal-900 border border-charcoal-800/80 rounded-sm overflow-hidden flex flex-col justify-between gold-border-hover"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 right-2.5 bg-charcoal-950/90 text-gold-400 text-[10px] font-serif italic px-2.5 py-0.5 rounded-sm border border-gold-500/10">
                  {item.category}
                </div>
              </div>
              <div className="p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-1.5">
                  <h4 className="font-serif text-sm font-semibold text-white tracking-wide">
                    {item.name}
                  </h4>
                  <span className="text-xs font-serif text-gold-500 font-bold">${item.price}</span>
                </div>
                <p className="text-xs text-charcoal-400 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                <div className="pt-2 border-t border-charcoal-800/60 flex items-center justify-between">
                  <StarRating rating={item.rating || 4.7} />
                  <span className="text-[9px] font-mono text-charcoal-500 uppercase">Beverly Hills Exclusive</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Reservation CTA banner */}
      <section id="reservation-banner" className="py-24 relative overflow-hidden bg-charcoal-950 border-t border-charcoal-900">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1920"
            alt="Intimate seating background"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/75 to-charcoal-950" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Secured Admissions</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-extrabold tracking-tight">
            Unlock Your Private Reservation
          </h2>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Due to our curated table count and bespoke tableside preparation cycles, we highly recommend booking at least 48 hours in advance. For parties larger than 8, please contact our Guest Relations captain directly.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('#/reservation')}
              className="px-10 py-4 bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer inline-flex items-center gap-2"
            >
              <Calendar size={13} className="stroke-[2.5px]" />
              Secure A Table Now
            </button>
          </div>
        </div>
      </section>

      {/* 6. High-End Testimonials Carousel Grid */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Patron Echoes</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-tight">
            Experiences of the Inner Circle
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-charcoal-900/40 border border-charcoal-800 p-8 rounded-sm relative flex flex-col justify-between"
            >
              <span className="absolute top-4 right-6 font-serif text-6xl text-gold-500/10 pointer-events-none">“</span>
              <div className="space-y-4">
                <StarRating rating={t.rating} />
                <p className="text-sm text-gold-100/90 font-serif italic leading-relaxed">
                  "{t.review}"
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-charcoal-800/80 flex justify-between items-center text-xs">
                <div>
                  <h4 className="text-white font-semibold tracking-wide">{t.name}</h4>
                  <p className="text-charcoal-500 text-[11px]">{t.role}</p>
                </div>
                <span className="text-[10px] font-mono text-charcoal-500">{t.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. The Gastronomy Lab & Atelier */}
      <section id="culinary-lab" className="py-24 border-t border-charcoal-900 bg-charcoal-950/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/1 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text details */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Atelier</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-cream font-bold tracking-tight">
                Where Science Marries Ancestral Heritage
              </h2>
              <p className="text-sm text-cream/70 font-light leading-relaxed max-w-xl">
                At the Aurelius Research Lab, we dissect the molecular properties of smoke vectors, clay-tandoor porosity, and spice oil emulsifications. Our team marries cutting-edge gastrophysics—such as centrifuge-clarified mint reductions and liquid-nitrogen frozen tamarind snow—with ancestral Pakistani clay-oven cooking secrets. 
              </p>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed max-w-xl">
                By understanding how high-temperature charcoal heat binds spices to protein cells at the molecular level, we recreate Lahore and Karachi street classics into Michelin-caliber fine art. Every plate is balanced to provide deep flavor harmony alongside majestic visual design.
              </p>
              <div className="pt-2 grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:gap-8">
                <div>
                  <h4 className="text-gold-500 font-serif text-2xl font-bold">24hr</h4>
                  <p className="text-[10px] font-mono text-charcoal-500 uppercase tracking-widest">Spice Marination Cycles</p>
                </div>
                <div>
                  <h4 className="text-gold-500 font-serif text-2xl font-bold">480°C</h4>
                  <p className="text-[10px] font-mono text-charcoal-500 uppercase tracking-widest">Oak Coal Charcoal Searing</p>
                </div>
                <div>
                  <h4 className="text-gold-500 font-serif text-2xl font-bold">100%</h4>
                  <p className="text-[10px] font-mono text-charcoal-500 uppercase tracking-widest">Biodynamic Organic Sourcing</p>
                </div>
              </div>
            </div>

            {/* Image display */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] rounded-none overflow-hidden border border-gold-500/10 shadow-2xl group relative">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
                  alt="Aurelius Molecular Lab"
                  className="w-full h-full object-cover filter brightness-[0.8] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-[9px] font-mono uppercase tracking-widest text-gold-300 bg-charcoal-950/80 px-2.5 py-1 border border-gold-500/25">
                  Internal Lab Camera #04
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. Sovereign Circle VIP Membership */}
      <section id="vip-sovereign-membership" className="py-24 border-t border-charcoal-900 bg-[#0a0a0a] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image display */}
            <div className="lg:col-span-5 lg:order-2 relative">
              <div className="aspect-[4/3] rounded-none overflow-hidden border border-gold-500/10 shadow-2xl group relative">
                <img
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800"
                  alt="Sovereign Lounge"
                  className="w-full h-full object-cover filter brightness-[0.7] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-[9px] font-mono uppercase tracking-widest text-gold-300 bg-charcoal-950/80 px-2.5 py-1 border border-gold-500/25">
                  Private Salon Seating
                </span>
              </div>
            </div>

            {/* Text details */}
            <div className="lg:col-span-7 lg:order-1 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Exclusive Allocations</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-cream font-bold tracking-tight">
                The Sovereign Circle Lounge
              </h2>
              <p className="text-sm text-cream/70 font-light leading-relaxed max-w-xl">
                For the absolute connoisseur, Aurelius introduces the Sovereign Circle—an invitation-only inner chamber designed for elite networking, private cellar storage, and guaranteed short-notice admissions. Members enjoy physical brass keys granting entry to our underground fireplace vault, where rare vintage wines and custom-curated, off-menu South Asian street-food fusions are served.
              </p>
              <div className="space-y-3.5 text-xs text-charcoal-300 font-light">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                  <span>Guaranteed high-tier salon reservations with a simple 4-hour notification window</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                  <span>Personal cellared bottle locker with humidity dials and biometric security access</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                  <span>Tableside consultations with Executive Chef Mercer to craft bespoke private banquet menus</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                  <span>First-priority invites to our quarterly Lahore-to-Beverly Hills Gastronomy summits</span>
                </div>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => onNavigate('#/contact')}
                  className="w-full sm:w-auto text-center px-6 sm:px-8 py-3.5 border border-gold-500 text-gold-500 text-[10px] uppercase tracking-[0.15em] hover:bg-gold-500 hover:text-black transition-all rounded-none cursor-pointer duration-300 font-semibold"
                >
                  Apply For Circle Sovereign Membership
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. Instagram gallery grid */}
      <section id="instagram-grid" className="border-t border-charcoal-900 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-1">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Social Showcase</span>
              <h3 className="font-serif text-2xl text-white font-bold">Captured Moments</h3>
            </div>
            <a
              href="https://instagram.com/aureliusfood"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-widest text-gold-500 hover:text-gold-300 transition-colors flex items-center gap-2 px-4 py-2 border border-gold-500/20 bg-gold-500/2 hover:bg-gold-500/5 rounded-sm"
            >
              <Instagram size={14} />
              <span>@aureliusfood</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramFeed.map((img) => (
              <div
                key={img.id}
                className="group relative aspect-square overflow-hidden rounded-sm border border-charcoal-900 shadow-md cursor-pointer"
              >
                <img
                  src={img.url}
                  alt={img.tag}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
                  <Instagram size={15} className="text-gold-500 self-end" />
                  <p className="text-[10px] font-serif text-white tracking-wide leading-snug">
                    {img.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </PageTransition>
  );
}
