import React, { useState, useMemo } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { GALLERY_ITEMS } from '../data';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'interior' | 'cuisine' | 'wine' | 'behind-the-scenes'>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filters = [
    { id: 'all', name: 'All Masterpieces' },
    { id: 'cuisine', name: 'Cuisine Art' },
    { id: 'interior', name: 'The Salon Interior' },
    { id: 'wine', name: 'Sommelier Treasures' },
    { id: 'behind-the-scenes', name: 'Culinary Laboratory' }
  ];

  // Filtered gallery items
  const filteredGallery = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(item => item.category === activeFilter);
  }, [activeFilter]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      const nextIndex = (selectedImageIndex + 1) % filteredGallery.length;
      setSelectedImageIndex(nextIndex);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      const prevIndex = (selectedImageIndex - 1 + filteredGallery.length) % filteredGallery.length;
      setSelectedImageIndex(prevIndex);
    }
  };

  return (
    <PageTransition>
      {/* Gallery Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600"
            alt="Gallery background"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Visual Archives</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            The Aurelius Showcase
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Witness the intricate relationship between ingredient architectures and warm, candlelight spatial designs.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12" id="gallery-filters">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-4 py-2.5 text-xs uppercase tracking-widest transition-all rounded-none cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-gold-500 text-charcoal-950 font-bold shadow-md'
                  : 'text-cream/70 bg-charcoal-900/30 border border-charcoal-900 hover:text-gold-500 hover:border-gold-500/20'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-items-grid">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedImageIndex(index)}
              className="group relative aspect-square sm:aspect-[4/3] rounded-sm overflow-hidden border border-charcoal-900 bg-charcoal-900 cursor-pointer shadow-lg hover:border-gold-500/30 transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-charcoal-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="flex items-center justify-between text-xs text-gold-500 font-mono">
                  <span className="uppercase tracking-widest">{item.category}</span>
                  <Maximize2 size={14} className="stroke-[2px]" />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <div className="w-8 h-[1.5px] bg-gold-500" />
                  <h3 className="font-serif text-white text-base tracking-wide font-medium">
                    {item.title}
                  </h3>
                  <span className="block text-[9px] font-mono text-charcoal-400 uppercase tracking-widest">
                    Aurelius Beverly Hills Studio
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImageIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedImageIndex(null)}
            id="gallery-lightbox-modal"
          >
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-6 right-6 p-2 text-charcoal-400 hover:text-gold-500 hover:scale-105 transition-all focus:outline-none cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X size={28} />
            </button>

            {/* Lightbox Content Frame */}
            <div
              className="relative max-w-5xl w-full aspect-[4/3] max-h-[80vh] rounded-sm overflow-hidden border border-gold-500/20 bg-charcoal-900 shadow-2xl flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredGallery[selectedImageIndex].image}
                alt={filteredGallery[selectedImageIndex].title}
                className="w-full h-full object-contain"
              />

              {/* Prev button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-sm bg-charcoal-950/80 border border-charcoal-800 text-charcoal-300 hover:text-gold-500 hover:border-gold-500/20 transition-all cursor-pointer focus:outline-none"
                aria-label="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next button */}
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-sm bg-charcoal-950/80 border border-charcoal-800 text-charcoal-300 hover:text-gold-500 hover:border-gold-500/20 transition-all cursor-pointer focus:outline-none"
                aria-label="Next Image"
              >
                <ChevronRight size={24} />
              </button>

              {/* Info ribbon */}
              <div className="absolute bottom-0 left-0 right-0 bg-charcoal-950/90 border-t border-charcoal-900 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                <div className="text-left">
                  <span className="text-[10px] font-mono uppercase text-gold-500 tracking-widest block mb-0.5">
                    {filteredGallery[selectedImageIndex].category}
                  </span>
                  <h4 className="font-serif text-sm sm:text-base text-white font-bold">
                    {filteredGallery[selectedImageIndex].title}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-charcoal-400 font-mono">
                  <Sparkles size={11} className="text-gold-500" />
                  <span>Image {selectedImageIndex + 1} of {filteredGallery.length}</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </PageTransition>
  );
}
