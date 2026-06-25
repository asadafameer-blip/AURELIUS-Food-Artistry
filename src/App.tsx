import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages imports
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Reservation from './pages/Reservation';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Events from './pages/Events';
import Faq from './pages/Faq';
import Order from './pages/Order';
import Careers from './pages/Careers';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
      // Scroll smoothly to top on route change
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Set fallback if there is no hash
    if (!window.location.hash) {
      window.location.hash = '#/';
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (path: string) => {
    window.location.hash = path;
  };

  const getPage = () => {
    const hash = currentPath || '#/';
    
    if (hash === '#/' || hash === '') {
      return <Home onNavigate={handleNavigate} />;
    }
    if (hash === '#/menu') {
      return <Menu />;
    }
    if (hash === '#/about') {
      return <About />;
    }
    if (hash === '#/gallery') {
      return <Gallery />;
    }
    if (hash === '#/reservation') {
      return <Reservation />;
    }
    if (hash === '#/contact') {
      return <Contact />;
    }
    if (hash === '#/blog') {
      return <Blog onNavigate={handleNavigate} />;
    }
    if (hash === '#/events') {
      return <Events />;
    }
    if (hash === '#/faq') {
      return <Faq />;
    }
    if (hash === '#/order') {
      return <Order />;
    }
    if (hash === '#/careers') {
      return <Careers />;
    }
    if (hash === '#/privacy') {
      return <Privacy />;
    }
    if (hash === '#/terms') {
      return <Terms />;
    }
    if (hash.startsWith('#/blog/')) {
      const slug = hash.replace('#/blog/', '');
      return <BlogPost slug={slug} onNavigate={handleNavigate} />;
    }
    
    // Custom luxury 404 page
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 space-y-6 max-w-md mx-auto pt-24 pb-16" id="custom-444-view">
        <span className="font-serif text-6xl font-bold text-gold-500/20">404</span>
        <h2 className="font-serif text-3xl text-white font-bold tracking-tight">Lost in the Gastronomy</h2>
        <p className="text-xs text-charcoal-400 leading-relaxed font-light">
          The corridor you searched for appears to be empty. Perhaps our seasonal menus have evolved or the chamber does not exist.
        </p>
        <button
          onClick={() => handleNavigate('#/')}
          className="px-8 py-3.5 border border-gold-500 text-gold-500 text-xs font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-black transition-all duration-300 rounded-none cursor-pointer"
        >
          Return to the Foyer
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-charcoal-950 text-charcoal-300 font-sans selection:bg-gold-500 selection:text-charcoal-950" id="aurelius-app-root">
      {/* Sticky, Ambient Header Navbar */}
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />
      
      {/* Active Page Viewport Content */}
      <main className="flex-grow">
        {getPage()}
      </main>
      
      {/* Footer across all layouts */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
