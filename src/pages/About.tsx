import React from 'react';
import { Award, Compass, Heart, Leaf, Shield, User } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { CHEFS } from '../data';

export default function About() {
  const storyTimeline = [
    {
      year: '2012',
      title: 'The Forager’s Vision',
      subtitle: 'Alba & Paris Roots',
      description: 'Chef Aurelius Mercer spent years foraging forest gold truffles and researching organic soil structures across Europe, envisioning an upscale restaurant that unites high-end design aesthetics with direct farm-to-table traceability.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600'
    },
    {
      year: '2018',
      title: 'Beverly Hills Suite Launch',
      subtitle: 'Entering the West Coast',
      description: 'Aurelius opened its heavy cedar doors on Wilshire Boulevard, revealing an intimate main dining salon lit by dynamic candle installations. It immediately became a sanctuary for epicureans, critics, and world travelers.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600'
    },
    {
      year: '2023',
      title: 'The Sovereign Michelin Star',
      subtitle: 'Accolades & Prestige',
      description: 'Recognized for absolute technical consistency, luxurious visual plating, and an unparalleled private-reserve wine cellar, Aurelius was awarded its sovereign Michelin rating, validating our team’s deep devotion.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const corePhilosophy = [
    {
      icon: <Leaf className="text-gold-500" size={24} />,
      title: 'Zero-Impact Agriculture',
      description: 'Our herbs, tubers, and garnishes are sourced exclusively from multi-generational certified biodynamic farms using regenerative topsoil principles.'
    },
    {
      icon: <Compass className="text-gold-500" size={24} />,
      title: 'Artistic Plating Anatomy',
      description: 'Every single plate is curated as a visual architecture, utilizing specific dimensional heights, asymmetric balances, and emotional negative spaces.'
    },
    {
      icon: <Heart className="text-gold-500" size={24} />,
      title: 'Bespoke Patron Journeys',
      description: 'We believe fine-dining is an intimate choreography. Our captains catalog diner preferences, memory triggers, and allergies to deliver tailored menus.'
    }
  ];

  return (
    <PageTransition>
      {/* About Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1600"
            alt="About background"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Chronicle</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Our Story &amp; Heritage
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Unveiling the minds, hands, and pristine philosophies that define the signature luxury food brand of Beverly Hills.
          </p>
        </div>
      </section>

      {/* Philosophy Values Section */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {corePhilosophy.map((phil, idx) => (
            <div
              key={idx}
              className="bg-charcoal-900/30 border border-charcoal-900 p-5 rounded-sm hover:border-gold-500/20 transition-all text-center space-y-3 group max-w-[280px] sm:max-w-none mx-auto w-full"
            >
              <div className="w-10 h-10 bg-gold-500/5 rounded-full flex items-center justify-center mx-auto border border-gold-500/20 group-hover:bg-gold-500/10 transition-colors">
                {phil.icon}
              </div>
              <h3 className="font-serif text-sm text-white font-semibold tracking-wide">
                {phil.title}
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed font-light">
                {phil.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Alternating Story Timeline Section */}
      <section className="py-20 bg-charcoal-900/10 border-y border-charcoal-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Evolution</span>
            <h2 className="font-serif text-3xl text-white font-bold">The Aurelius Chronology</h2>
            <div className="w-16 h-[1.5px] bg-gold-500 mx-auto mt-3" />
          </div>

          <div className="space-y-16 lg:space-y-24">
            {storyTimeline.map((item, idx) => (
              <div
                key={item.year}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image panel */}
                <div className={`lg:col-span-6 relative ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/11] rounded-sm overflow-hidden border border-charcoal-800 shadow-xl group">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  {/* Floating Year badge */}
                  <div className="absolute -top-4 -left-4 bg-gold-500 text-charcoal-950 font-serif font-bold text-xl px-5 py-2 rounded-none shadow-md">
                    {item.year}
                  </div>
                </div>

                {/* Text panel */}
                <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                  <span className="text-xs font-mono text-gold-500 uppercase tracking-widest">{item.subtitle}</span>
                  <h3 className="font-serif text-2xl text-white font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-400 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Culinary Masters Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Minds of the Hearth</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold tracking-tight">
            The Culinary Artisans
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {CHEFS.map((chef) => (
            <div
              key={chef.name}
              className="bg-charcoal-900/20 border border-charcoal-900 p-5 rounded-sm text-center flex flex-col items-center justify-between hover:border-gold-500/20 transition-all group max-w-[270px] sm:max-w-none mx-auto w-full"
            >
              <div className="space-y-4 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold-500/20 group-hover:border-gold-500/60 transition-colors shadow-lg">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-serif text-base text-white font-bold group-hover:text-gold-300 transition-colors">
                    {chef.name}
                  </h3>
                  <p className="text-[10px] font-mono uppercase text-gold-500 tracking-wider">
                    {chef.role}
                  </p>
                </div>

                <p className="text-[11px] text-charcoal-400 leading-relaxed font-light max-w-xs">
                  {chef.bio}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-charcoal-900 w-full flex items-center justify-center gap-2 text-charcoal-500 hover:text-gold-500 transition-colors cursor-pointer text-xs font-mono">
                <User size={12} />
                <span>View Full CV &amp; Accolades</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Architectural Masterpiece & Interior Design */}
      <section className="py-24 border-t border-charcoal-900 bg-charcoal-950/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Design Text */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Sanctuary</span>
              <h2 className="font-serif text-3xl text-white font-bold tracking-tight">
                Architectural Alchemy: Black Slate &amp; Amber Glow
              </h2>
              <p className="text-sm text-cream/70 font-light leading-relaxed">
                The interior of Aurelius is an intentional curation of textures and lighting, crafted to create an immediate sense of intimate sanctuary. Our physical walls are lined with hand-split basalt rock from Mount Etna, dampening sound waves to allow soft conversations to flourish.
              </p>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                We custom-designed the brass fixtures and gold-leaf pillars in collaboration with metal sculptors from Milan. Every light source is carefully calibrated to 2700 Kelvin—a warm, amber temperature that flatters the skin, accentuates the deep colors of our dishes, and brings out the golden hues in our signature Lahore street-style street plates.
              </p>
            </div>

            {/* Design Image */}
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden rounded-none border border-charcoal-800 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
                  alt="Aurelius Salon Architecture"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-[10px] font-mono text-gold-300 bg-charcoal-950/80 px-3 py-1 border border-gold-500/10">
                  Main Salon Basalt Stonework
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Global Foraging & Sourcing Network */}
      <section className="py-24 border-t border-charcoal-900 bg-charcoal-900/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Source</span>
            <h2 className="font-serif text-3xl text-white font-bold">Our Global Foraging Map</h2>
            <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-4 space-y-2 rounded-none gold-border-hover max-w-[260px] sm:max-w-none mx-auto w-full">
              <span className="text-[10px] font-mono text-gold-500 font-bold uppercase">Gilgit-Baltistan, PK</span>
              <h4 className="font-serif text-sm text-white font-semibold">Wild Pine Nuts &amp; Saffron</h4>
              <p className="text-[11px] text-charcoal-400 leading-relaxed font-light">
                Hand-harvested chilgoza pine nuts and premium organic mountain saffron gathered by multi-generational families in northern valleys, adding sweet, high-altitude woody undertones to our sauces.
              </p>
            </div>
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-4 space-y-2 rounded-none gold-border-hover max-w-[260px] sm:max-w-none mx-auto w-full">
              <span className="text-[10px] font-mono text-gold-500 font-bold uppercase">Alba, Italy</span>
              <h4 className="font-serif text-sm text-white font-semibold">White Truffles</h4>
              <p className="text-[11px] text-charcoal-400 leading-relaxed font-light">
                Unearthed by trained lagotto romagnolo hounds under dense oak woodlands, flown directly in temperature-balanced humidor chambers to conserve volatile essential oils.
              </p>
            </div>
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-4 space-y-2 rounded-none gold-border-hover max-w-[260px] sm:max-w-none mx-auto w-full">
              <span className="text-[10px] font-mono text-gold-500 font-bold uppercase">Miyazaki, Japan</span>
              <h4 className="font-serif text-sm text-white font-semibold">A4 Grade Wagyu</h4>
              <p className="text-[11px] text-charcoal-400 leading-relaxed font-light">
                Individually cataloged black haired cattle raised on private grasslands with rich local feed, yielding an incredibly dense, marbling fat layer that melts uniformly.
              </p>
            </div>
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-4 space-y-2 rounded-none gold-border-hover max-w-[260px] sm:max-w-none mx-auto w-full">
              <span className="text-[10px] font-mono text-gold-500 font-bold uppercase">Central Coast, CA</span>
              <h4 className="font-serif text-sm text-white font-semibold">Regenerative Root Crops</h4>
              <p className="text-[11px] text-charcoal-400 leading-relaxed font-light">
                Harvested daily at sunrise from organic biodynamic farms using premium compost soils, delivering unparalleled sugars and crisps to our dining plates.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 7. The Sensory Fermentation Lab */}
      <section className="py-24 border-t border-charcoal-900 bg-charcoal-950/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Lab Image */}
            <div className="lg:col-span-6 lg:order-2">
              <div className="aspect-[16/10] overflow-hidden rounded-none border border-charcoal-800 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=800"
                  alt="Aurelius Fermentation Vault"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-[10px] font-mono text-gold-300 bg-charcoal-950/80 px-3 py-1 border border-gold-500/10">
                  Atmospheric Vinegar Glass Jars
                </span>
              </div>
            </div>

            {/* Lab Text */}
            <div className="lg:col-span-6 lg:order-1 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Vault Laboratory</span>
              <h2 className="font-serif text-3xl text-white font-bold tracking-tight">
                Slow Gastronomy: Aging &amp; Fermentation
              </h2>
              <p className="text-sm text-cream/70 font-light leading-relaxed">
                Time is one of our most valued culinary ingredients. Tucked away under our main cellars sits the Aurelius Fermentation Vault. Here, we manage temperature and bacterial ecosystems to cultivate our own signature vinegars, live lactic ferments, and aged proteins.
              </p>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                We ferment organic local apples with wild rosehips for over nine months, producing a bright, aromatic vinegar used to dress our cured amberjack. We also dry-age heritage meats under charcoal salt plates, which naturally infuses deep mineral elements and intensifies the natural savory juices prior to coal-searing.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Accolades & Prestige Badges */}
      <section className="py-20 border-t border-charcoal-900 bg-charcoal-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Recognition</span>
            <h2 className="font-serif text-3xl text-white font-bold">Standard of Excellence</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <div className="p-4 border border-charcoal-900 bg-charcoal-900/10 hover:border-gold-500/15 transition-all text-center space-y-1 rounded-none max-w-[200px] sm:max-w-none mx-auto w-full">
              <span className="text-gold-500 text-2xl font-serif font-extrabold block">★ ★</span>
              <h4 className="font-serif text-[11px] font-semibold text-white uppercase tracking-wider">Michelin Star</h4>
              <p className="text-[10px] text-charcoal-500 font-light font-sans">High Culinary Distinction (2024-2026)</p>
            </div>
            <div className="p-4 border border-charcoal-900 bg-charcoal-900/10 hover:border-gold-500/15 transition-all text-center space-y-1 rounded-none max-w-[200px] sm:max-w-none mx-auto w-full">
              <span className="text-gold-500 text-2xl font-serif font-extrabold block">98/100</span>
              <h4 className="font-serif text-[11px] font-semibold text-white uppercase tracking-wider">Wine Spectator</h4>
              <p className="text-[10px] text-charcoal-500 font-light font-sans">Grand Cellar Excellence</p>
            </div>
            <div className="p-4 border border-charcoal-900 bg-charcoal-900/10 hover:border-gold-500/15 transition-all text-center space-y-1 rounded-none max-w-[200px] sm:max-w-none mx-auto w-full">
              <span className="text-gold-500 text-2xl font-serif font-extrabold block">Top 10</span>
              <h4 className="font-serif text-[11px] font-semibold text-white uppercase tracking-wider">Elite Traveler</h4>
              <p className="text-[10px] text-charcoal-500 font-light font-sans">Most Exclusive US Dining</p>
            </div>
            <div className="p-4 border border-charcoal-900 bg-charcoal-900/10 hover:border-gold-500/15 transition-all text-center space-y-1 rounded-none max-w-[200px] sm:max-w-none mx-auto w-full">
              <span className="text-gold-500 text-2xl font-serif font-extrabold block">★ ★ ★ ★ ★</span>
              <h4 className="font-serif text-[11px] font-semibold text-white uppercase tracking-wider">James Beard</h4>
              <p className="text-[10px] text-charcoal-500 font-light font-sans">Best Hospitality Award</p>
            </div>
          </div>

        </div>
      </section>

    </PageTransition>
  );
}
