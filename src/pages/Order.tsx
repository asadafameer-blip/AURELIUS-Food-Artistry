import React, { useState, useMemo } from 'react';
import { ShoppingBag, CheckCircle, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Sparkles, Award } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { MENU_ITEMS } from '../data';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function Order() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<'all' | 'starters' | 'mains' | 'desserts' | 'drinks'>('all');
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    address: '',
    gateCode: '',
    deliveryNotes: ''
  });
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Sliced or full items
  const displayItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (id: string, name: string, price: number, image: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id, name, price, quantity: 1, image }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  const deliveryFee = cartSubtotal > 150 ? 0 : 25; // Elite delivery fee waiver
  const serviceCharge = Math.round(cartSubtotal * 0.05); // 5% luxury service wrapping
  const cartTotal = cartSubtotal + deliveryFee + serviceCharge;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length > 0 && deliveryInfo.name && deliveryInfo.address && deliveryInfo.phone) {
      const generatedOrderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedOrderId);
      setIsOrdered(true);
    }
  };

  return (
    <PageTransition>
      {/* Order Header banner */}
      <section className="relative py-16 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600"
            alt="Order background decoration"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Elite Delivery</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Aurelius At Home
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Savor Michelin-quality masterpieces wrapped in double-layered thermal chambers, dispatched via our private luxury courier network.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {isOrdered ? (
          /* Order success screen */
          <div className="max-w-3xl mx-auto bg-charcoal-900 border border-gold-500/30 p-8 sm:p-12 rounded-sm shadow-2xl space-y-8" id="order-success-container">
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gold-500/10 border-2 border-gold-500 rounded-full flex items-center justify-center mx-auto text-gold-500">
                <CheckCircle size={32} />
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold-500">Dispatch Initiated</span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold">
                Your Feast Is En Route
              </h2>
              <p className="text-xs text-charcoal-400 font-mono">
                Order Ticket ID: <span className="text-gold-400 font-bold font-sans text-sm tracking-widest">{orderId}</span>
              </p>
            </div>

            <div className="border-t border-b border-charcoal-800 py-6 space-y-4 text-sm">
              <h3 className="font-serif text-base text-white font-bold">Delivery Protocol &amp; Details</h3>
              <p className="text-charcoal-300 font-light leading-relaxed">
                Thank you, <span className="text-white font-semibold">{deliveryInfo.name}</span>. Your gourmet banquet is currently being packaged in sterile airtight ceramic plates surrounded by dry-ice thermal shields, ensuring absolute temperature integrity.
              </p>

              <div className="bg-charcoal-950 p-4 rounded-sm border border-charcoal-800 text-xs text-charcoal-400 space-y-2">
                <div>
                  <span className="text-gold-500 font-bold uppercase tracking-wider block">Courier Destination Address:</span>
                  <span className="text-white font-light">{deliveryInfo.address}</span>
                </div>
                {deliveryInfo.deliveryNotes && (
                  <div>
                    <span className="text-gold-500 font-bold uppercase tracking-wider block">Special Courier Protocols:</span>
                    <span className="italic">"{deliveryInfo.deliveryNotes}"</span>
                  </div>
                )}
              </div>
            </div>

            {/* Steps process */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-gold-400 font-semibold font-mono">Courier Progress Track</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="border border-gold-500/30 bg-gold-500/5 p-4 rounded-sm space-y-1">
                  <p className="text-gold-500 font-bold">1. Kitchen Crafting</p>
                  <p className="text-[10px] text-charcoal-400">Chef refining cuts &amp; thermal sealing</p>
                </div>
                <div className="border border-charcoal-800 bg-charcoal-950 p-4 rounded-sm space-y-1 opacity-60">
                  <p className="text-white font-semibold">2. Handover Dispatch</p>
                  <p className="text-[10px] text-charcoal-400">Loading into temperature pods</p>
                </div>
                <div className="border border-charcoal-800 bg-charcoal-950 p-4 rounded-sm space-y-1 opacity-60">
                  <p className="text-white font-semibold">3. Private Transit</p>
                  <p className="text-[10px] text-charcoal-400">Estimated transit: 35-45 mins</p>
                </div>
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={() => {
                  setIsOrdered(false);
                  setCart([]);
                }}
                className="bg-charcoal-950 border border-gold-500/20 text-cream hover:border-gold-500 hover:text-gold-500 px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer"
              >
                Order Again
              </button>
            </div>

          </div>
        ) : (
          /* Normal ordering dashboard layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Products grid column */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Category tabs */}
              <div className="flex flex-wrap items-center gap-2" id="order-categories">
                {['all', 'starters', 'mains', 'desserts', 'drinks'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as any)}
                    className={`px-4 py-2 text-xs uppercase tracking-widest rounded-none border transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-gold-500 text-charcoal-950 border-gold-500 font-bold'
                        : 'bg-charcoal-900/40 border-charcoal-900 text-cream/70 hover:text-gold-500 hover:border-gold-500/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Items grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="order-items-grid">
                {displayItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-charcoal-900/40 border border-charcoal-900 rounded-sm overflow-hidden flex items-center gap-4 p-4 gold-border-hover relative"
                  >
                    <div className="w-20 h-20 rounded-sm overflow-hidden shrink-0 border border-charcoal-800">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-grow space-y-1">
                      <h4 className="font-serif text-sm font-semibold text-white line-clamp-1">{item.name}</h4>
                      <p className="text-[11px] text-charcoal-500 line-clamp-2 leading-relaxed">{item.description}</p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-serif text-xs text-gold-500 font-bold">${item.price}</span>
                        <button
                          onClick={() => addToCart(item.id, item.name, item.price, item.image)}
                          className="bg-gold-500/5 hover:bg-gold-500 text-gold-500 hover:text-charcoal-950 border border-gold-500/20 text-[10px] uppercase tracking-widest px-3 py-1 rounded-none transition-all cursor-pointer font-bold"
                        >
                          + Add To Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Shopping cart side panel */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Bag summary */}
              <div className="bg-charcoal-900/60 border border-charcoal-900 p-6 rounded-sm space-y-6">
                <div className="flex items-center justify-between border-b border-charcoal-850 pb-4">
                  <h3 className="font-serif text-base text-white font-bold flex items-center gap-2">
                    <ShoppingBag size={16} className="text-gold-500" />
                    Bespoke Banquet Bag
                  </h3>
                  <span className="text-xs font-mono bg-gold-500/10 text-gold-500 px-2 py-0.5 rounded-sm">
                    {cart.reduce((s, i) => s + i.quantity, 0)} Items
                  </span>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-10 space-y-2">
                    <p className="text-xs text-charcoal-400 font-light italic">Your bag is empty.</p>
                    <p className="text-[10px] text-charcoal-500">Select items from our list to begin building your home dining chapters.</p>
                  </div>
                ) : (
                  <>
                    {/* Cart Items list */}
                    <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-start justify-between gap-3 text-xs border-b border-charcoal-900/40 pb-3">
                          <div className="space-y-0.5 text-left">
                            <h4 className="text-white font-medium line-clamp-1">{item.name}</h4>
                            <p className="font-mono text-[10px] text-gold-500">${item.price} each</p>
                          </div>
                          
                          <div className="flex items-center gap-2.5">
                            <div className="flex items-center border border-charcoal-800 bg-charcoal-950 rounded-sm">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="px-1.5 py-0.5 text-charcoal-400 hover:text-white transition-colors cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="px-1 text-[11px] font-mono font-medium text-white">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="px-1.5 py-0.5 text-charcoal-400 hover:text-white transition-colors cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                            
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-charcoal-500 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Item"
                              aria-label="Remove item"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Subtotal table */}
                    <div className="border-t border-charcoal-800 pt-4 space-y-2.5 text-xs text-charcoal-400 font-mono">
                      <div className="flex justify-between">
                        <span>Items Subtotal:</span>
                        <span className="text-white">${cartSubtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Luxury Thermal Packing:</span>
                        <span className="text-white">{deliveryFee === 0 ? 'WAVED (W)' : `$${deliveryFee}`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Concierge Fee (5%):</span>
                        <span className="text-white">${serviceCharge}</span>
                      </div>
                      <div className="flex justify-between border-t border-charcoal-800 pt-2.5 text-sm text-gold-500 font-bold">
                        <span className="uppercase tracking-wider">Estimated Total:</span>
                        <span className="text-gold-400">${cartTotal}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Checkout shipping info form */}
              {cart.length > 0 && (
                <div className="bg-charcoal-900/40 border border-charcoal-900 p-6 rounded-sm space-y-4">
                  <h4 className="font-serif text-sm text-white font-bold tracking-tight">Dispatch Instructions</h4>
                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="order-name">
                        Recipient Name *
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        placeholder="Julian Vance"
                        value={deliveryInfo.name}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, name: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="order-phone">
                        Contact Phone *
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        required
                        placeholder="(310) 555-8822"
                        value={deliveryInfo.phone}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, phone: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="order-address">
                        Delivery Address *
                      </label>
                      <input
                        id="order-address"
                        type="text"
                        required
                        placeholder="e.g. 1000 Bel Air Rd, Los Angeles, CA"
                        value={deliveryInfo.address}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, address: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold font-mono" htmlFor="order-notes">
                        Courier gate code &amp; protocols
                      </label>
                      <textarea
                        id="order-notes"
                        rows={2}
                        placeholder="e.g. Code #441, ring bell 3, leave in package drawer..."
                        value={deliveryInfo.deliveryNotes}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, deliveryNotes: e.target.value })}
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold-500/50 text-white rounded-sm px-3.5 py-2.5 text-xs focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gold-500 hover:bg-gold-600 text-charcoal-950 text-[11px] font-bold uppercase tracking-widest py-3.5 rounded-none transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Place Dispatch Order</span>
                      <ArrowRight size={13} className="stroke-[2.5px]" />
                    </button>

                  </form>
                </div>
              )}

            </div>

          </div>
        )}

        {/* 4. Gourmet Packaging & Elite Unboxing Guide */}
        <div className="mt-24 border-t border-charcoal-900 pt-20">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Presentation</span>
            <h3 className="font-serif text-3xl text-white font-bold">Unboxing the Luxury</h3>
            <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-charcoal-900/30 border border-charcoal-900 p-8 text-center space-y-4 rounded-none hover:border-gold-500/15 transition-all">
              <div className="w-10 h-10 rounded-full border border-gold-500/25 bg-gold-500/5 flex items-center justify-center mx-auto text-gold-500">
                <span className="text-xs font-mono">01</span>
              </div>
              <h4 className="font-serif text-base text-white font-bold">Induction Warming Stones</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Our thermal boxes are lined with pre-heated basalt induction stones, securing a steady 65°C chamber temperature to keep chapli kababs and wagyu steaks perfectly warm during transit.
              </p>
            </div>
            <div className="bg-charcoal-900/30 border border-charcoal-900 p-8 text-center space-y-4 rounded-none hover:border-gold-500/15 transition-all">
              <div className="w-10 h-10 rounded-full border border-gold-500/25 bg-gold-500/5 flex items-center justify-center mx-auto text-gold-500">
                <span className="text-xs font-mono">02</span>
              </div>
              <h4 className="font-serif text-base text-white font-bold">Linen &amp; Gold Accoutrements</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Each package arrives with hand-pressed linen napkins, biodegradable black-and-gold utensils, a single wax-sealed envelope containing the custom menu, and fresh rose petals.
              </p>
            </div>
            <div className="bg-charcoal-900/30 border border-charcoal-900 p-8 text-center space-y-4 rounded-none hover:border-gold-500/15 transition-all">
              <div className="w-10 h-10 rounded-full border border-gold-500/25 bg-gold-500/5 flex items-center justify-center mx-auto text-gold-500">
                <span className="text-xs font-mono">03</span>
              </div>
              <h4 className="font-serif text-base text-white font-bold">Clarified Dipping Elixirs</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                Sauces are packaged in individual glass vials under argon gas to prevent oxidation, allowing you to pour fresh tamarind reduction and mint coulis onto your samosa chaat deconstruction tableside.
              </p>
            </div>
          </div>
        </div>

        {/* 5. Chauffeur Delivery Service Zones Map */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Courier Logistics</span>
              <h3 className="font-serif text-2xl text-white font-bold">Our Beverly Hills Delivery Zones</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                To guarantee taste purity and perfect temperatures, we restrict our private luxury courier dispatchments to a strict 15-mile radius around our Beverly Hills salon. 
              </p>
              
              <div className="space-y-3.5 text-xs text-charcoal-300">
                <div className="flex justify-between border-b border-charcoal-900 pb-2">
                  <span>Zone A (Beverly Hills, Bel Air, Brentwood)</span>
                  <span className="text-emerald-400 font-semibold font-mono">15 - 25 Min</span>
                </div>
                <div className="flex justify-between border-b border-charcoal-900 pb-2">
                  <span>Zone B (Santa Monica, Pacific Palisades, Century City)</span>
                  <span className="text-emerald-400 font-semibold font-mono">25 - 35 Min</span>
                </div>
                <div className="flex justify-between border-b border-charcoal-900 pb-2">
                  <span>Zone C (West Hollywood, Malibu Coast East, Hollywood Hills)</span>
                  <span className="text-amber-400 font-semibold font-mono">35 - 45 Min</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/9] border border-charcoal-900 bg-charcoal-950 p-6 rounded-none text-center flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute inset-0 opacity-15">
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                    alt="Los Angeles Map overlay"
                    className="w-full h-full object-cover filter brightness-[0.2]"
                  />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-full border border-gold-500/35 bg-gold-500/5 flex items-center justify-center mx-auto text-gold-400 animate-pulse">
                    <ShoppingBag size={20} />
                  </div>
                  <h4 className="font-serif text-base text-white font-bold">Real-time Chauffeur Dispatch Active</h4>
                  <p className="text-xs text-charcoal-400 max-w-sm mx-auto font-light leading-relaxed">
                    Our direct temperature-sealed fleet is currently online. Placing your order now secures immediate protein allocation and driver assignment.
                  </p>
                </div>
                <span className="text-[9px] font-mono text-charcoal-500 relative z-10">
                  *Delivery times are subject to change during Friday evening freeway rushes.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Corporate Lunch & Tasting Box Packages */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 bg-charcoal-950/20 -mx-4 px-4 sm:-mx-8 sm:px-8 py-16">
          <div className="max-w-5xl mx-auto text-center space-y-4 mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Corporate Hospitality</span>
            <h3 className="font-serif text-3xl text-white font-bold">Upscale Executive Box Banquets</h3>
            <p className="text-xs text-charcoal-400 max-w-xl mx-auto font-light">
              Make corporate meetings, board presentations, or VIP guest welcomes extraordinary. We offer custom-curated lunch and dinner packages delivered directly to office chambers in Los Angeles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3 rounded-none text-center">
              <span className="text-xs font-mono text-gold-500 font-bold uppercase">The Boardroom Combo</span>
              <h4 className="font-serif text-base text-white font-semibold">Tasting Box I</h4>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                Includes our Golden Truffle Croquettes, the Peshawar Chapli Kabab Burger, and deconstructed champagne pear tartlet.
              </p>
              <p className="text-gold-500 font-serif font-bold text-sm pt-2">$65 per box</p>
            </div>
            <div className="bg-charcoal-950 border border-gold-500/20 p-6 space-y-3 rounded-none text-center relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-500 text-charcoal-950 text-[8px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-none">
                Most Requested
              </span>
              <span className="text-xs font-mono text-gold-500 font-bold uppercase">The President Selection</span>
              <h4 className="font-serif text-base text-white font-semibold">Tasting Box II</h4>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                Includes the Amberjack Tartare, the Lahore Bun Kabab, Masala potato batons, and Valrhona Aurelius melt orb.
              </p>
              <p className="text-gold-500 font-serif font-bold text-sm pt-2">$85 per box</p>
            </div>
            <div className="bg-charcoal-950 border border-charcoal-900 p-6 space-y-3 rounded-none text-center">
              <span className="text-xs font-mono text-gold-500 font-bold uppercase">The Sovereign Feast</span>
              <h4 className="font-serif text-base text-white font-semibold">Tasting Box III</h4>
              <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                Includes the saffron sea scallops, our Karachi seekh kabab roll, and pistachio cremeux with raspberry soil.
              </p>
              <p className="text-gold-500 font-serif font-bold text-sm pt-2">$95 per box</p>
            </div>
          </div>
        </div>

        {/* 7. Plating Guidelines from Chef Mercer */}
        <div className="mt-20 border-t border-charcoal-900 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden rounded-none border border-charcoal-900 shadow-xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
                  alt="Plating design"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
              </div>
            </div>
            
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Gourmet Plating Academics</span>
              <h3 className="font-serif text-2xl text-white font-bold">At-Home Michelin Plating</h3>
              <p className="text-xs text-charcoal-400 leading-relaxed font-light">
                To recreate the high-fashion aesthetics of our main salon, we provide a step-by-step visual plating handbook with each dispatch order. Transgress food from paper into living visual sculpture on your own chinaware.
              </p>
              <div className="space-y-3.5 text-xs text-charcoal-300 font-light">
                <p><strong>Step 1:</strong> Pre-heat your plates in an oven at 50°C to secure the meat sugars on contact.</p>
                <p><strong>Step 2:</strong> Sweep our signature mint-coriander emulsion in an asymmetric curve across the center.</p>
                <p><strong>Step 3:</strong> Stack the shami patty or chapli kabab at a high-angle to establish visual dimensions.</p>
                <p><strong>Step 4:</strong> Garnish with our hand-clipped microgreens and a single golden radish round.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 8. Courier Patrons Reviews */}
        <div className="mt-20 border-t border-charcoal-900 pt-20 pb-10">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">Patron Echoes</span>
            <h3 className="font-serif text-2xl text-white font-bold">Home-Dining Experience reviews</h3>
            <div className="w-16 h-[1.5px] bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-6 space-y-3 rounded-none">
              <span className="text-gold-500 text-sm font-serif">★ ★ ★ ★ ★</span>
              <p className="text-xs text-gold-100 font-serif italic">
                "The Peshawar Chapli Burger arrived unbelievably hot! It felt like I was eating right beside the main salon chandeliers. The unboxing experience with the wax-sealed envelope was an outstanding touch."
              </p>
              <p className="text-[10px] font-mono text-charcoal-500">— Lady Julianna Vance, Bel-Air</p>
            </div>
            <div className="bg-charcoal-900/40 border border-charcoal-900 p-6 space-y-3 rounded-none">
              <span className="text-gold-500 text-sm font-serif">★ ★ ★ ★ ★</span>
              <p className="text-xs text-gold-100 font-serif italic">
                "We ordered the Lahore Street Bun Kabab and masala potato batons for an executive board lunch. Our clients were completely blown away by the sophisticated spice-marination and gorgeous golden presentation!"
              </p>
              <p className="text-[10px] font-mono text-charcoal-500">— Arthur Sterling, Sterling Capital Corp</p>
            </div>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
