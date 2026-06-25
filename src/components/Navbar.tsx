import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '#/' },
    { name: 'Menu', path: '#/menu' },
    { name: 'About', path: '#/about' },
    { name: 'Gallery', path: '#/gallery' },
    { name: 'Events', path: '#/events' },
    { name: 'Blog', path: '#/blog' },
    { name: 'Careers', path: '#/careers' },
    { name: 'FAQ', path: '#/faq' },
    { name: 'Contact', path: '#/contact' },
  ];

  const handleLinkClick = (path: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(path);
  };

  const cleanPath = (p: string) => {
    if (!p) return '#/';
    return p;
  };

  const isActive = (path: string) => {
    const p1 = cleanPath(currentPath);
    const p2 = cleanPath(path);
    if (p2 === '#/') {
      return p1 === '#/' || p1 === '';
    }
    return p1.startsWith(p2);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-charcoal-950/90 backdrop-blur-md border-b border-gold-500/10 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => handleLinkClick('#/')}
            className="flex flex-col items-start focus:outline-none group text-left cursor-pointer"
          >
            <span className="font-serif text-2xl tracking-[0.2em] text-gold-500 font-bold transition-colors group-hover:text-gold-300">
              AURELIUS
            </span>
            <span className="text-[9px] font-sans tracking-[0.3em] text-cream/60 uppercase -mt-1 group-hover:text-cream">
              Food &amp; Artistry
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                id={`nav-link-${link.name.toLowerCase()}`}
                onClick={() => handleLinkClick(link.path)}
                className={`text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 py-1 relative cursor-pointer font-sans font-semibold ${
                  isActive(link.path)
                    ? 'text-gold-500'
                    : 'text-cream/85 hover:text-gold-500'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              id="header-order-btn"
              onClick={() => handleLinkClick('#/order')}
              className={`text-[10px] uppercase tracking-[0.15em] px-5 py-2.5 border transition-all duration-300 cursor-pointer font-semibold ${
                isActive('#/order')
                  ? 'border-gold-500 text-gold-500 bg-gold-500/5'
                  : 'border-gold-500/20 text-cream hover:border-gold-500 hover:text-gold-500'
              }`}
            >
              Order Online
            </button>
            <button
              id="header-reserve-btn"
              onClick={() => handleLinkClick('#/reservation')}
              className="px-6 py-2.5 border border-gold-500 text-gold-500 text-[10px] uppercase tracking-[0.15em] hover:bg-gold-500 hover:text-black transition-all rounded-none cursor-pointer duration-300 font-semibold"
            >
              Book Table
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              id="mobile-quick-reserve"
              onClick={() => handleLinkClick('#/reservation')}
              className="p-2 text-gold-500 border border-gold-500/20 rounded-sm hover:bg-gold-500/5 transition-colors cursor-pointer"
              title="Book Table"
            >
              <Calendar size={18} />
            </button>
            <button
              id="hamburger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gold-500 focus:outline-none transition-transform active:scale-90 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-charcoal-950 border-b border-gold-500/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  id={`mobile-nav-link-${link.name.toLowerCase()}`}
                  onClick={() => handleLinkClick(link.path)}
                  className={`w-full text-left py-2.5 px-3 rounded-sm text-sm uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive(link.path)
                      ? 'bg-gold-500/10 text-gold-500 border-l-2 border-gold-500 font-semibold pl-4'
                      : 'text-charcoal-300 hover:bg-charcoal-900 hover:text-gold-300 pl-3'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 flex flex-col sm:flex-row gap-2 px-3">
                <button
                  id="mobile-order-btn"
                  onClick={() => handleLinkClick('#/order')}
                  className="w-full text-center py-2.5 border border-charcoal-700 text-charcoal-300 text-xs uppercase tracking-widest rounded-sm hover:border-gold-500 transition-colors cursor-pointer"
                >
                  Order Online
                </button>
                <button
                  id="mobile-reserve-btn"
                  onClick={() => handleLinkClick('#/reservation')}
                  className="w-full text-center py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 text-charcoal-950 text-xs font-semibold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2 hover:from-gold-600 cursor-pointer"
                >
                  <Calendar size={14} />
                  Book A Table
                </button>
              </div>
              <div className="pt-2 flex items-center justify-center gap-1 text-[11px] text-charcoal-400 font-mono">
                <Phone size={11} className="text-gold-500" />
                <span>RSVP: (310) 555-8822</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
