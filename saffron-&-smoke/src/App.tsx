/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Send, 
  Star,
  Quote,
  Clock3,
  Mail,
  XCircle,
  Sparkles,
  UtensilsCrossed,
  CheckCircle2
} from 'lucide-react';
import { MENU_HIGHLIGHTS, GALLERY_ITEMS, TESTIMONIALS, MenuItem } from './data';

export default function App() {
  // Navigation states
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrollOpaque, setScrollOpaque] = useState<boolean>(false);
  
  // Hero parallax translation state
  const [scrollY, setScrollY] = useState<number>(0);

  // Menu category filter
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Gallery lightbox states
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Testimonials carousel index
  const [testimonialIndex, setTestimonialIndex] = useState<number>(0);
  
  // Reservation states
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: '2',
    specialRequests: ''
  });
  const [isSubmittingBooking, setIsSubmittingBooking] = useState<boolean>(false);
  const [bookingConfirmation, setBookingConfirmation] = useState<any | null>(null);

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  // Auto-slide testimonials timer ref
  const testimonialTimer = useRef<NodeJS.Timeout | null>(null);

  // Handle window scroll actions (for sticky nav and parallax)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      if (currentScrollY > 60) {
        setScrollOpaque(true);
      } else {
        setScrollOpaque(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set up scrollspy observer to update active catalog item
  useEffect(() => {
    const sections = ['home', 'about', 'menu', 'gallery', 'reservations', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger near screen middle
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    sections.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) observer.observe(el);
    });

    // Also observe all general elements with '.reveal-element' for scroll animations
    const revealCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.05
    });

    const revealEls = document.querySelectorAll('.reveal-element');
    revealEls.forEach(el => revealObserver.observe(el));

    return () => {
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    startTestimonialTimer();
    return () => stopTestimonialTimer();
  }, [testimonialIndex]);

  const startTestimonialTimer = () => {
    stopTestimonialTimer();
    testimonialTimer.current = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, 6000); // 6s rotation
  };

  const stopTestimonialTimer = () => {
    if (testimonialTimer.current) {
      clearInterval(testimonialTimer.current);
    }
  };

  const handleTestimonialPrev = () => {
    stopTestimonialTimer();
    setTestimonialIndex(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleTestimonialNext = () => {
    stopTestimonialTimer();
    setTestimonialIndex(prev => (prev + 1) % TESTIMONIALS.length);
  };

  // Lightbox Navigation helpers
  const handleLightboxPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  const handleLightboxNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev! + 1) % GALLERY_ITEMS.length);
    }
  };

  // Keydown escape listeners for modal closing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setBookingConfirmation(null);
      }
      if (e.key === 'ArrowRight' && lightboxIndex !== null) {
        setLightboxIndex(prev => (prev! + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft' && lightboxIndex !== null) {
        setLightboxIndex(prev => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  // Handle Reservation submit action
  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.date) return;

    setIsSubmittingBooking(true);
    
    // Simulate real database receipt delay
    setTimeout(() => {
      setIsSubmittingBooking(false);
      const randomCode = 'SS-' + Math.floor(100000 + Math.random() * 900000);
      setBookingConfirmation({
        ...bookingForm,
        code: randomCode,
        tableNum: Math.floor(Math.random() * 25) + 1
      });
    }, 1200);
  };

  // Handle Newsletter submit
  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSubscribed(false), 5000);
  };

  // Filtered Menu Items
  const filteredMenuItems = selectedCategory === 'all' 
    ? MENU_HIGHLIGHTS 
    : MENU_HIGHLIGHTS.filter(dish => dish.category === selectedCategory);

  return (
    <div id="restaurant-site-root" className="min-h-screen selection:bg-brand-saffron selection:text-white bg-bg-primary text-brand-cream font-sans">

      {/* 1. STICKY NAVIGATION BAR */}
      <span id="nav-anchor" className="absolute top-0"></span>
      <header 
        id="navbar-container"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12 ${
          scrollOpaque 
            ? 'glass-nav bg-[#1a1a1ae0] backdrop-blur-md shadow-lg border-b border-white/5 py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Design */}
          <a 
            id="brand-logo-link"
            href="#home" 
            className="flex items-center space-x-2.5 group focus:outline-none"
            onClick={() => setActiveSection('home')}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand-saffron scale-110 rounded-full blur-sm opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
              <span className="relative w-10 h-10 bg-gradient-to-tr from-brand-saffron to-[#f5a259] rounded-full flex items-center justify-center border border-white/10 text-white shadow-md">
                <Flame className="w-5.5 h-5.5 text-[#1a1a1a] stroke-[2.5]" />
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-semibold tracking-wider text-white select-none">
                SAFFRON <span className="text-brand-saffron-light">&amp;</span> SMOKE
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-brand-saffron-light -mt-1 uppercase">Middle Eastern Fusion</span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav id="desktop-links" className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-wider uppercase">
            {[
              { id: 'home', label: 'Home' },
              { id: 'menu', label: 'Menu' },
              { id: 'about', label: 'About' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'reservations', label: 'Reservations' },
              { id: 'contact', label: 'Contact' }
            ].map(item => (
              <a
                id={`nav-link-${item.id}`}
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`nav-link transition-colors duration-300 ${
                  activeSection === item.id 
                    ? 'text-brand-saffron-light font-bold' 
                    : 'text-brand-cream-dim hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Glowing CTA Button Header */}
          <div className="hidden lg:block">
            <a 
              id="header-booking-cta"
              href="#reservations"
              className="px-5 py-2.5 bg-brand-saffron hover:bg-brand-saffron-light text-bg-primary font-bold text-xs tracking-wider uppercase rounded-sm transition-all duration-300 shadow-md hover:shadow-brand-saffron/20 border border-brand-saffron-light/20"
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button 
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brand-cream hover:text-brand-saffron-light focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              id="mobile-dropdown-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute left-0 top-full w-full bg-[#1e1e1e] border-b border-white/5 backdrop-blur-xl lg:hidden overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col space-y-5">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'menu', label: 'Menu Highlights' },
                  { id: 'about', label: 'Our Story' },
                  { id: 'gallery', label: 'Visual Gallery' },
                  { id: 'reservations', label: 'Table Booking' },
                  { id: 'contact', label: 'Get in Touch' }
                ].map(item => (
                  <a
                    id={`mobile-nav-${item.id}`}
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setActiveSection(item.id);
                    }}
                    className={`text-lg font-medium tracking-wide border-l-2 pl-4 transition-all duration-150 ${
                      activeSection === item.id 
                        ? 'text-brand-saffron border-brand-saffron font-bold' 
                        : 'text-brand-cream-dim border-transparent hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a 
                  id="mobile-booking-cta"
                  href="#reservations"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full mt-4 py-3 bg-brand-saffron hover:bg-brand-saffron-light text-[#1a1a1a] text-center font-bold tracking-wider uppercase rounded-sm shadow-md transition-colors"
                >
                  Book Instant Table
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>


      {/* 2. HERO SECTION */}
      <section 
        id="home" 
        className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
      >
        {/* Background Image Container with Parallax Scale & Translation factor calculated from scrollY */}
        <div className="absolute inset-0 z-0 bg-black">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-75 brightness-[0.38] contrast-[1.05]"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600')`,
              transform: `translateY(${scrollY * 0.18}px) scale(${1 + scrollY * 0.0003})`,
            }}
            referrerPolicy="no-referrer"
          ></div>

          {/* Saffron Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/40 to-[#1a1a1a]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60"></div>
          
          {/* Subtle Ember dust lighting effect */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#1d120a] to-transparent pointer-events-none opacity-40"></div>
        </div>

        {/* Hero Material Content */}
        <div id="hero-content" className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4"
          >
            <div className="inline-flex items-center space-x-2 bg-brand-saffron/10 border border-brand-saffron/20 px-4 py-1.5 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-brand-saffron-light" />
              <span className="text-xs uppercase tracking-[0.3em] font-medium text-brand-saffron-light">London’s Fine Fire Grill</span>
            </div>
          </motion.div>

          <motion.h1 
            id="hero-tagline"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-black tracking-tight leading-[1.05] drop-shadow-md mb-6"
          >
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-saffron via-[#f4a259] to-[#ffedd5] italic font-semibold">Fire</span> Meets <span className="relative">Flavor<span className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-[3px] bg-brand-saffron"></span></span>
          </motion.h1>

          <motion.p 
            id="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-brand-cream-dim text-base md:text-xl font-light leading-relaxed max-w-2xl mb-12 drop-shadow"
          >
            Experience a theatrical celebration of heritage wood-fire grilling. Persian delicacies and Levantine secrets woven with modern British fusion in the heart of London.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5"
          >
            <a 
              id="hero-book-button"
              href="#reservations"
              className="px-8 py-4 bg-gradient-to-r from-brand-saffron to-[#e0894a] hover:from-brand-saffron-light hover:to-[#f5ab6c] text-bg-primary font-bold text-sm tracking-widest uppercase transition-all duration-300 rounded-sm animate-glow-pulse shadow-xl shadow-brand-saffron/10 focus:outline-none focus:ring-2 focus:ring-brand-saffron/50"
            >
              Book a Table
            </a>
            <a 
              id="hero-menu-button"
              href="#menu"
              className="px-8 py-4 bg-transparent hover:bg-white/5 text-white font-bold text-sm tracking-widest uppercase border border-white/20 hover:border-brand-saffron-light/50 transition-all duration-300 rounded-sm focus:outline-none"
            >
              Explore Menu
            </a>
          </motion.div>

          {/* Quick Info Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="absolute bottom-10 left-0 right-0 hidden md:flex justify-center space-x-12 px-4 text-xs font-mono tracking-widest text-[#9c9485]"
          >
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-brand-saffron-light" />
              <span>42 GOLDEN SQ, SOHO, LONDON</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock3 className="w-4 h-4 text-brand-saffron-light" />
              <span>DAILY: 12:00 - 23:30</span>
            </div>
            <div className="flex items-center space-x-2">
              <UtensilsCrossed className="w-4 h-4 text-brand-saffron-light" />
              <span>MICHELIN STYLED GRILL</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll down elegant visual cue */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-70">
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-brand-saffron to-transparent animate-bounce"></div>
        </div>
      </section>


      {/* 3. ABOUT SECTION */}
      <section 
        id="about" 
        className="relative py-24 md:py-32 bg-gradient-to-b from-[#1a1a1a] via-[#1f1e1d] to-[#1a1a1a] px-6 md:px-12 overflow-hidden border-y border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story text on one side */}
            <div className="lg:col-span-7 space-y-8 reveal-element">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-brand-saffron font-bold font-mono">Our Heritage &amp; Passion</span>
                <h2 id="about-heading" className="font-serif text-3xl md:text-5xl lg:text-6xl text-white leading-tight font-bold">
                  Saffron Infused. <br />
                  <span className="italic font-light text-[#ffedd5] relative">Woodfire Smoke Roasted.</span>
                </h2>
                <div className="w-20 h-[3px] bg-brand-saffron mt-2"></div>
              </div>
              
              <div className="space-y-6 text-[#dedad2] text-sm md:text-base leading-relaxed font-light">
                <p>
                  Founded in Soho in 2024, <strong className="text-white font-medium">Saffron &amp; Smoke</strong> rose from a collaborative obsession with the primeval magic of fire and the exotic brilliance of dried saffron styles. Our creators set out to marry traditional charcoal cooking techniques of the ancient Middle East with the multi-dimensional, vibrant food landscape of modern London.
                </p>
                <p>
                  Every ingredient we touch pays homage to legendary trade routes. High-welfare British cuts are dry-rubbed for days in hand-pestled sumac, cardamoms, and black limes. Then, they are kissed by raw cherrywood and olivewood flames, monitored by master flame-grillers. The result is charred perfection on the outside, and exquisite butter-tenderness on the inside.
                </p>
                <p className="border-l-2 border-brand-saffron pl-4 italic text-brand-saffron-light text-base my-4">
                  "Cooking with raw fire requires absolute instinct. There is no gas dial, no temperature thermostat. Only the glowing coals, the spitting fat, and the aromatic wood smoke that dyes the culinary soul."
                </p>
                <p>
                  Complementing the grill is our specialized custom-built dome oven, producing continuously baked golden clay flatbreads. Combined with our signature cold-pressed infused olive oil cocktails, your experience with Saffron &amp; Smoke is more than dining—it is a full sensory theater.
                </p>
              </div>

              {/* Icon Stats section */}
              <div id="heritage-stats" className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5 font-mono">
                <div>
                  <div className="text-3xl font-serif text-brand-saffron-light">500°C</div>
                  <div className="text-[10px] uppercase text-[#9c9485] tracking-wider mt-1">Woodfire Clay Grills</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-brand-saffron-light">100%</div>
                  <div className="text-[10px] uppercase text-[#9c9485] tracking-wider mt-1">Hand-Ground Spices</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-brand-saffron-light">36 Hrs</div>
                  <div className="text-[10px] uppercase text-[#9c9485] tracking-wider mt-1">Lamb Shank Marinating</div>
                </div>
              </div>
            </div>

            {/* Floating premium images on the other side */}
            <div className="lg:col-span-5 relative reveal-element">
              <div className="relative mx-auto max-w-[400px] lg:max-w-none">
                
                {/* Accent colored solid back box overlay */}
                <div className="absolute -top-4 -left-4 w-1/3 h-1/3 border-t-2 border-l-2 border-brand-saffron"></div>
                <div className="absolute -bottom-4 -right-4 w-1/3 h-1/3 border-b-2 border-r-2 border-brand-saffron"></div>
                
                {/* Secondary offset image */}
                <div className="absolute -bottom-10 -left-10 w-2/3 aspect-[4/5] rounded shadow-2xl overflow-hidden hidden md:block border border-white/10 z-10 transition-transform hover:scale-105 duration-500">
                  <img 
                    id="about-secondary-img"
                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600" 
                    alt="Spitting coal grills" 
                    className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Primary large image */}
                <div className="aspect-[4/5] overflow-hidden rounded shadow-2xl border border-white/10 relative">
                  <div className="absolute inset-0 bg-[#d97d3d]/10 hover:opacity-0 transition-opacity duration-500 mix-blend-color"></div>
                  <img 
                    id="about-primary-img"
                    src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000" 
                    alt="Saffron & Smoke atmospheric dining tables" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 4. MENU HIGHLIGHTS SECTION */}
      <section 
        id="menu" 
        className="py-24 md:py-32 bg-[#1a1a1a] px-6 md:px-12 relative"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4 reveal-element">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-saffron font-bold">The Saffron Culinary Theatre</span>
            <h2 id="menu-heading" className="font-serif text-3xl md:text-5xl text-white font-bold">Our Signature Masterpieces</h2>
            <div className="w-16 h-[2.5px] bg-brand-saffron mx-auto mt-2"></div>
            <p className="text-[#a8a196] text-sm md:text-base font-light">
              Each dish embodies custom artisan craft. Fire-charred outer skins and tender insides decorated with high-shelf aromatic infusions.
            </p>
          </div>

          {/* Dynamic Tabs list to filter dishes */}
          <div id="menu-categories" className="flex flex-wrap justify-center items-center gap-2 mb-12 reveal-element font-mono text-xs tracking-wider">
            {[
              { id: 'all', label: 'ALL CRATED' },
              { id: 'Signature Grills', label: 'SIGNATURE grills' },
              { id: 'Mezze Flairs', label: 'MEZZE flairs' },
              { id: 'Sweet Infusions', label: 'Sweet Infusions' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full uppercase border transition-all duration-300 focus:outline-none ${
                  selectedCategory === cat.id 
                    ? 'bg-brand-saffron border-brand-saffron text-bg-primary font-bold shadow-md shadow-brand-saffron/10' 
                    : 'bg-[#242424]/40 border-white/5 text-[#a8a196] hover:text-white hover:border-brand-saffron/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid of Dishes container */}
          <div id="menu-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((dish) => (
                <motion.div
                  id={`menu-card-${dish.id}`}
                  key={dish.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.45 }}
                  className="group bg-[#242424] rounded-sm overflow-hidden flex flex-col justify-between border border-white/5 transition-all duration-300 hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-2 hover:border-brand-saffron/20"
                >
                  
                  {/* Card Visual Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    
                    {/* Signature and spicy tags */}
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 font-mono text-[9px] uppercase tracking-wider">
                      {dish.isSignature && (
                        <span className="bg-brand-saffron text-bg-primary font-bold px-2.5 py-1 rounded-sm flex items-center gap-1 shadow-md">
                          <Sparkles className="w-3 h-3 fill-bg-primary" /> Signature Dish
                        </span>
                      )}
                      {dish.spicyLevel && dish.spicyLevel > 0 && (
                        <span className="bg-[#bd3624] text-white px-2 py-1 rounded-sm font-bold flex items-center gap-0.5 shadow-md">
                          {Array.from({ length: dish.spicyLevel }).map((_, i) => (
                            <Flame key={i} className="w-3 h-3 fill-white" />
                          ))}
                        </span>
                      )}
                    </div>

                    {/* Image overlay shadow gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 z-0"></div>
                    
                    {/* Zooming Image */}
                    <img 
                      src={dish.image} 
                      alt={dish.name} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                      referrerPolicy="no-referrer"
                    />

                    {/* Saffron Glow Accent Indicator bottom line */}
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-brand-saffron transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500起源"></div>
                  </div>

                  {/* Card Info details */}
                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.04] pb-3">
                        <h3 className="font-serif text-xl text-white group-hover:text-brand-saffron-light transition-colors duration-300 font-bold">
                          {dish.name}
                        </h3>
                        <span className="text-xl font-serif text-brand-saffron-light font-black whitespace-nowrap">
                          {dish.price}
                        </span>
                      </div>
                      <p className="text-brand-cream-dim text-xs md:text-sm line-clamp-3 leading-relaxed font-light">
                        {dish.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono tracking-wider pt-2">
                      <span className="text-[#a8a196] border-l border-brand-saffron pl-2.5 uppercase">{dish.category}</span>
                      <a href="#reservations" className="text-brand-saffron-light hover:text-white transition-colors duration-150 flex items-center gap-1 group-hover:underline">
                        Order at Table &rarr;
                      </a>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mini Info banner below details */}
          <div id="allergen-warning" className="mt-16 text-center border-t border-white/5 pt-8 font-mono text-[11px] text-[#9c9485] reveal-element">
            <p>Please note: All raw meats are sourced from certified organic free-range farms in the UK. Please inform your server of any dietary allergies.</p>
          </div>

        </div>
      </section>


      {/* 5. VISUAL GALLERY SECTION */}
      <section 
        id="gallery" 
        className="py-24 bg-gradient-to-b from-[#1a1a1a] to-[#222120] px-6 md:px-12 relative border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Header info */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4 reveal-element">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-brand-saffron font-bold">Behind the Glowing Hearth</span>
            <h2 id="gallery-heading" className="font-serif text-3xl md:text-5xl text-white font-bold">Saffron Lens Gallery</h2>
            <div className="w-16 h-[2.5px] bg-brand-saffron mx-auto mt-2"></div>
            <p className="text-[#a8a196] text-sm md:text-base font-light">
              Experience the visual rhythm of crackling flames, hand-marrinated meats, and our premium bohemian dining salon.
            </p>
          </div>

          {/* Masonry or structured grid view of 8 items */}
          <div id="gallery-grid" className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 reveal-element">
            {GALLERY_ITEMS.map((item, idx) => (
              <div 
                id={`gallery-card-${item.id}`}
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="break-inside-avoid relative rounded overflow-hidden group cursor-pointer border border-white/5 shadow-md hover:shadow-brand-saffron/10 hover:border-brand-saffron/20 transition-all duration-300"
              >
                {/* Dynamic Overlay details appearing on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <span className="text-[10px] uppercase font-mono text-brand-saffron-light tracking-widest mb-1">{item.category}</span>
                  <p className="font-serif text-lg text-white font-semibold transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </p>
                  <span className="text-[11px] font-mono text-[#a8a196] mt-2 flex items-center gap-1.5">
                    Click to view details 🔎
                  </span>
                </div>

                {/* Saffron Colored tint element */}
                <div className="absolute inset-0 bg-brand-saffron/5 group-hover:bg-transparent transition-all duration-300"></div>

                {/* Actual image */}
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-auto object-cover rounded shadow transition-all duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

        </div>

        {/* Gallery interactive Zoom Lightbox Overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div 
              id="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-[#121212]/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4 md:p-8 selection:bg-transparent"
            >
              
              {/* Close button lightbox */}
              <button 
                id="lightbox-close"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 text-white/70 hover:text-brand-saffron-light hover:rotate-90 transition-all duration-300 focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Lightbox inner content card */}
              <div id="lightbox-card" className="relative max-w-5xl w-full flex flex-col items-center justify-center space-y-4">
                
                {/* Image navigation controls */}
                <div className="relative w-full flex items-center justify-between">
                  
                  {/* Left button */}
                  <button 
                    id="lightbox-prev"
                    onClick={handleLightboxPrev}
                    className="absolute -left-2 md:-left-16 p-3 bg-[#242424]/80 text-white rounded-full hover:text-brand-saffron-light border border-white/10 hover:bg-black transition-colors focus:outline-none z-10"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  {/* Main display container */}
                  <motion.div 
                    id="lightbox-image-container"
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="mx-auto select-none rounded overflow-hidden max-h-[70vh] bg-[#1e1e1e] border border-white/5 relative flex justify-center items-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img 
                      src={GALLERY_ITEMS[lightboxIndex].src} 
                      alt={GALLERY_ITEMS[lightboxIndex].title} 
                      className="max-h-[70vh] max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>

                  {/* Right button */}
                  <button 
                    id="lightbox-next"
                    onClick={handleLightboxNext}
                    className="absolute -right-2 md:-right-16 p-3 bg-[#242424]/80 text-white rounded-full hover:text-brand-saffron-light border border-white/10 hover:bg-black transition-colors focus:outline-none z-10"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                </div>

                {/* Lightbox text legend */}
                <motion.div 
                  id="lightbox-info-metadata"
                  key={`caption-${lightboxIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.1 }}
                  className="text-center max-w-xl text-white px-2 py-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-saffron">{GALLERY_ITEMS[lightboxIndex].category}</span>
                  <h3 className="font-serif text-xl font-bold mt-1.5">{GALLERY_ITEMS[lightboxIndex].title}</h3>
                  <p className="text-xs text-[#a8a196] font-mono mt-2 tracking-wide">Image {lightboxIndex + 1} of {GALLERY_ITEMS.length}</p>
                </motion.div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </section>


      {/* 6. TESTIMONIALS SECTION */}
      <section 
        id="testimonials" 
        className="py-24 bg-bg-secondary px-6 md:px-12 relative overflow-hidden flex flex-col justify-center border-y border-white/5"
      >
        {/* Absolute branding background smoke */}
        <div className="absolute inset-x-0 -top-12 h-24 bg-gradient-to-b from-[#222120] to-transparent opacity-80 pointer-events-none"></div>
        <div className="absolute -right-24 top-1/4 w-96 h-96 bg-brand-saffron/2 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute -left-24 bottom-1/4 w-96 h-96 bg-brand-saffron/2 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto w-full relative z-10">
          
          <div className="text-center mb-12 reveal-element">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-saffron font-bold">Critics &amp; Gastronomes</span>
            <h2 id="testimonials-heading" className="font-serif text-2xl md:text-4xl text-white font-bold mt-2">Praise Spreads like Wildfire</h2>
            <div className="w-12 h-[2px] bg-brand-saffron mx-auto mt-2.5"></div>
          </div>

          {/* Testimonial Active Slider element */}
          <div id="testimonial-carousel-box" className="relative px-6 md:px-12 py-10 bg-bg-primary rounded border border-white/5 shadow-xl min-h-[300px] flex flex-col justify-between reveal-element">
            
            {/* Top quote icon marker */}
            <div className="absolute -top-6 left-8 p-3.5 bg-brand-saffron rounded-full text-[#1a1a1a] shadow-lg">
              <Quote className="w-5 h-5 fill-[#1a1a1a]" />
            </div>

            {/* Main Quote slider */}
            <AnimatePresence mode="wait">
              <motion.div
                id={`testimonial-${TESTIMONIALS[testimonialIndex].id}`}
                key={testimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 md:space-y-8 flex flex-col justify-between flex-grow pt-4"
              >
                {/* Critic rating star stars row */}
                <div className="flex space-x-1 justify-start">
                  {Array.from({ length: TESTIMONIALS[testimonialIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-saffron text-brand-saffron" />
                  ))}
                </div>

                {/* Statement text */}
                <p className="text-[#e2ddd5] text-base md:text-xl lg:text-2xl font-light italic leading-relaxed font-serif">
                  "{TESTIMONIALS[testimonialIndex].quote}"
                </p>

                {/* Subtitle Critic info */}
                <div className="flex items-center justify-between border-t border-white/[0.04] pt-6">
                  <div>
                    <h4 className="text-white text-base font-semibold tracking-wide">
                      {TESTIMONIALS[testimonialIndex].name}
                    </h4>
                    <span className="text-xs font-mono text-brand-saffron-light tracking-wide uppercase">
                      {TESTIMONIALS[testimonialIndex].role}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#8a8377]">{TESTIMONIALS[testimonialIndex].date}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation controls & Indicators row */}
            <div id="testimonial-navigation" className="flex items-center justify-between mt-10 pt-4">
              
              {/* Dot Indicators */}
              <div className="flex space-x-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      stopTestimonialTimer();
                      setTestimonialIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none ${
                      testimonialIndex === i ? 'w-6 bg-brand-saffron' : 'w-1.5 bg-[#5e584f]'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              {/* Angle Arrows */}
              <div className="flex space-x-2.5">
                <button
                  id="testimonial-prev-arrow"
                  onClick={handleTestimonialPrev}
                  className="p-2 border border-white/5 bg-[#222120] hover:bg-brand-saffron text-[#a8a196] hover:text-bg-primary rounded-full transition-colors focus:outline-none"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  id="testimonial-next-arrow"
                  onClick={handleTestimonialNext}
                  className="p-2 border border-white/5 bg-[#222120] hover:bg-brand-saffron text-[#a8a196] hover:text-bg-primary rounded-full transition-colors focus:outline-none"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* 7. RESERVATION SECTION */}
      <section 
        id="reservations" 
        className="py-24 md:py-32 bg-[#1a1a1a] px-6 md:px-12 relative flex flex-col items-center justify-center overflow-hidden"
      >
        <div className="max-w-7xl mx-auto w-full relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual guidelines details */}
            <div className="lg:col-span-5 space-y-8 reveal-element">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-brand-saffron font-bold font-mono">Sensory Fire Dining</span>
                <h2 id="booking-heading" className="font-serif text-3xl md:text-5xl text-white font-bold tracking-tight">Reserve Your Hearthside Table</h2>
                <div className="w-16 h-[2.5px] bg-brand-saffron"></div>
              </div>

              <p className="text-brand-cream-dim text-sm md:text-base leading-relaxed font-light">
                Secure your seat in front of our open wood-fire kitchen. Experience the spectacular culinary grill theater, accompanied by exceptional Middle Eastern wines and saffron infusions.
              </p>

              {/* Interactive Booking policies */}
              <div id="booking-policies" className="space-y-6 pt-4 text-xs font-mono text-[#a8a196]">
                <div className="flex items-start space-x-3">
                  <span className="text-brand-saffron-light p-1 bg-[#242424] rounded">🕒</span>
                  <div>
                    <span className="text-white block font-semibold mb-1">DRESS CODE POLICY</span>
                    <span>Smart Elegant. We kindly request guests to avoid athletic activewear and beachwear.</span>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-brand-saffron-light p-1 bg-[#242424] rounded">🥩</span>
                  <div>
                    <span className="text-white block font-semibold mb-1">GROUP RESERVATIONS</span>
                    <span>For booking structures with more than 8 guests, please drop us an email or phone call.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-brand-saffron-light p-1 bg-[#242424] rounded">✨</span>
                  <div>
                    <span className="text-white block font-semibold mb-1">RESERVATION GRACE PERIOD</span>
                    <span>Table slots are reserved for exactly 2 hours maximum from the time reserved. Grace period of 15 mins.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#242424] rounded border border-brand-saffron/10 text-brand-saffron-light font-mono text-center text-xs">
                📞 Need help? Call reservations: <span className="text-white underline font-semibold">+44 20 7946 0831</span>
              </div>
            </div>

            {/* Main Reservation Form */}
            <div className="lg:col-span-7 reveal-element relative">
              
              <div id="reservation-form-container" className="bg-[#242424] p-8 md:p-10 rounded-sm border border-white/5 shadow-2xl relative">
                
                {/* Grid backdrop accents */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#d97d3d]/30"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#d97d3d]/30"></div>

                <h3 className="font-serif text-2xl text-white font-bold mb-8 flex items-center justify-between border-b border-white/[0.04] pb-4">
                  <span>Booking details</span>
                  <span className="text-xs font-mono text-brand-saffron font-light uppercase tracking-wider">Instant Confirmation</span>
                </h3>

                {/* Real-time functional form */}
                <form id="booking-form" onSubmit={handleBookingSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name input */}
                    <div className="space-y-2">
                      <label htmlFor="name-input" className="block text-xs font-mono uppercase tracking-wider text-brand-saffron-light">Full Name</label>
                      <input 
                        type="text" 
                        id="name-input" 
                        required
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                        placeholder="e.g. Alexander Green"
                        className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream placeholder-[#666] focus:border-brand-saffron focus:outline-none focus:ring-1 focus:ring-brand-saffron transition-all"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email-input" className="block text-xs font-mono uppercase tracking-wider text-brand-saffron-light">Email Address</label>
                      <input 
                        type="email" 
                        id="email-input" 
                        required
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                        placeholder="e.g. alex@example.com"
                        className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream placeholder-[#666] focus:border-brand-saffron focus:outline-none focus:ring-1 focus:ring-brand-saffron transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Date picker */}
                    <div className="space-y-2">
                      <label htmlFor="date-input" className="block text-xs font-mono uppercase tracking-wider text-brand-saffron-light">Select Date</label>
                      <div className="relative">
                        <input 
                          type="date" 
                          id="date-input"
                          required
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                          min={new Date().toISOString().split('T')[0]} // Block historical dates
                          className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream focus:border-brand-saffron focus:outline-none transition-all cursor-pointer font-mono"
                        />
                      </div>
                    </div>

                    {/* Time Slot Select */}
                    <div className="space-y-2">
                      <label htmlFor="time-input" className="block text-xs font-mono uppercase tracking-wider text-brand-saffron-light">Preferred Time</label>
                      <div className="relative">
                        <select 
                          id="time-input"
                          value={bookingForm.time}
                          onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                          className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream focus:border-brand-saffron focus:outline-none focus:ring-1 focus:ring-brand-saffron transition-all cursor-pointer font-mono"
                        >
                          {['12:00', '12:30', '13:00', '13:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'].map(slot => (
                            <option key={slot} value={slot} className="bg-[#242424] text-white py-1">{slot}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Guest count */}
                    <div className="space-y-2">
                      <label htmlFor="guests-input" className="block text-xs font-mono uppercase tracking-wider text-[#d97d3d]">No. of Guests</label>
                      <div className="relative">
                        <select 
                          id="guests-input"
                          value={bookingForm.guests}
                          onChange={(e) => setBookingForm({...bookingForm, guests: e.target.value})}
                          className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream focus:border-brand-saffron focus:outline-none focus:ring-1 focus:ring-brand-saffron transition-all cursor-pointer font-mono"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map(qty => (
                            <option key={qty} value={qty} className="bg-[#242424] text-white py-1">{qty} {qty === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone input */}
                    <div className="space-y-2">
                      <label htmlFor="phone-input" className="block text-xs font-mono uppercase tracking-wider text-brand-saffron-light">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone-input" 
                        required
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                        placeholder="e.g. +44 7911 123456"
                        className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream placeholder-[#666] focus:border-brand-saffron focus:outline-none focus:ring-1 focus:ring-brand-saffron transition-all font-mono"
                      />
                    </div>

                    {/* Special request notes */}
                    <div className="space-y-2">
                      <label htmlFor="special-requests-input" className="block text-xs font-mono uppercase tracking-wider text-brand-saffron-light">Dietary / Special Requests</label>
                      <textarea 
                        id="special-requests-input"
                        value={bookingForm.specialRequests}
                        onChange={(e) => setBookingForm({...bookingForm, specialRequests: e.target.value})}
                        placeholder="e.g. Gluten-free, anniversary seating..."
                        rows={1}
                        className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm text-brand-cream placeholder-[#666] focus:border-brand-saffron focus:outline-none focus:ring-1 focus:ring-brand-saffron transition-all"
                      ></textarea>
                    </div>
                  </div>

                  {/* Submission and loading action buttons */}
                  <div className="pt-4">
                    <button 
                      id="submit-reservation"
                      type="submit" 
                      disabled={isSubmittingBooking}
                      className="w-full py-4 bg-brand-saffron hover:bg-brand-saffron-light text-[#1a1a1a] font-bold text-sm tracking-widest uppercase transition-all duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brand-saffron/40 hover:shadow-lg hover:shadow-brand-saffron/20 flex items-center justify-center space-x-2"
                    >
                      {isSubmittingBooking ? (
                        <>
                          {/* Searing smoke dynamic spinner */}
                          <div className="w-5 h-5 border-2 border-bg-primary border-t-transparent rounded-full animate-spin"></div>
                          <span>SECURING YOUR HEARTH...</span>
                        </>
                      ) : (
                        <span>BOOK INSTANT HEARTHTABLE</span>
                      )}
                    </button>
                  </div>

                </form>

              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Reservation Confirmation Success Modal */}
        <AnimatePresence>
          {bookingConfirmation && (
            <motion.div 
              id="booking-success-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingConfirmation(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-[120] flex items-center justify-center p-4 selection:bg-brand-saffron selection:text-white"
            >
              <motion.div 
                id="confirmation-card"
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-md w-full bg-[#242424] border border-brand-saffron/30 rounded-lg p-6 md:p-8 shadow-2xl relative overflow-hidden"
              >
                
                {/* Top Glowing Saffron Header band */}
                <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-brand-saffron to-brand-saffron-light"></div>
                
                {/* Success Check icon */}
                <div className="flex justify-center mb-6 pt-4">
                  <div className="w-14 h-14 bg-brand-saffron/10 border border-brand-saffron/40 rounded-full flex items-center justify-center text-brand-saffron-light animate-bounce">
                    <CheckCircle2 className="w-8 h-8 font-black" />
                  </div>
                </div>

                <div className="text-center space-y-2 mb-6">
                  <h3 className="font-serif text-2xl text-white font-bold">Booking Confirmed!</h3>
                  <p className="text-xs text-[#a8a196] font-mono">WE ARE EXCITED TO HOST YOUR FEAST</p>
                </div>

                {/* Reservation Voucher Summary details */}
                <div id="booking-receipt" className="bg-[#1a1a1a] rounded p-5 space-y-4 font-mono text-xs border border-white/5 relative">
                  
                  {/* Decorative ribbon edges */}
                  <div className="absolute top-0 right-0 p-3 text-[10px] bg-brand-saffron text-[#1a1a1a] font-bold tracking-wider rounded-bl">
                    TABLE {bookingConfirmation.tableNum}
                  </div>

                  <div className="space-y-3.5 pt-2">
                    <div className="flex justify-between border-b border-white/[0.05] pb-2">
                      <span className="text-brand-saffron-light">RESERVATION CODE:</span>
                      <span className="text-white font-bold tracking-wider text-sm">{bookingConfirmation.code}</span>
                    </div>

                    <div className="flex justify-between border-b border-white/[0.05] pb-2">
                      <span className="text-[#8a8377]">GUEST OF:</span>
                      <span className="text-white font-bold">{bookingConfirmation.name}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 border-b border-white/[0.05] pb-2 text-center text-[10px]">
                      <div>
                        <span className="text-[#8a8377] block mb-1">DATE</span>
                        <span className="text-white font-bold">{bookingConfirmation.date}</span>
                      </div>
                      <div>
                        <span className="text-[#8a8377] block mb-1">TIME</span>
                        <span className="text-white font-bold">{bookingConfirmation.time}</span>
                      </div>
                      <div>
                        <span className="text-[#8a8377] block mb-1">CAPACITY</span>
                        <span className="text-white font-bold">{bookingConfirmation.guests} Cover</span>
                      </div>
                    </div>

                    <div className="flex justify-between border-b border-white/[0.05] pb-2">
                      <span className="text-[#8a8377]">CONTACT PHONE:</span>
                      <span className="text-white">{bookingConfirmation.phone}</span>
                    </div>
                    
                    {bookingConfirmation.specialRequests && (
                      <div className="text-[11px] text-[#9c9485]">
                        <span className="text-brand-saffron-light">NOTES:</span> "{bookingConfirmation.specialRequests}"
                      </div>
                    )}
                  </div>

                  {/* Dresscode Reminder footer */}
                  <div className="pt-3 border-t border-dashed border-white/10 text-center text-[10px] text-[#8a8377] space-y-1">
                    <p>👔 REMINDER: Smart Elegant attire is requested.</p>
                    <p>📌 Please present this voucher screen at desk.</p>
                  </div>
                </div>

                {/* Close Button Confirmation action */}
                <div className="mt-6">
                  <button
                    id="close-confirmation-modal"
                    onClick={() => setBookingConfirmation(null)}
                    className="w-full py-3 bg-[#333] hover:bg-[#444] text-white font-semibold text-xs uppercase tracking-wider rounded transition-colors focus:outline-none"
                  >
                    Done
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </section>


      {/* 8. FOOTER AND CONTACT DETAILS */}
      <footer 
        id="contact" 
        className="bg-[#121212] pt-20 pb-10 text-brand-cream-dim px-6 md:px-12 relative border-t border-white/5 font-sans"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          
          {/* Logo Brand statement column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2.5">
              <span className="w-8 h-8 bg-brand-saffron rounded-full flex items-center justify-center border border-white/10 text-[#1a1a1a]">
                <Flame className="w-4 h-4 text-bg-primary stroke-[2.5]" />
              </span>
              <span className="font-serif text-lg tracking-wider text-white font-semibold select-none">
                SAFFRON <span className="text-brand-saffron-light">&amp;</span> SMOKE
              </span>
            </div>

            <p className="text-xs md:text-sm leading-relaxed font-light text-[#9c9485]">
              Experience ancient culinary craft woven with a modern London heart. Fire-grilled delicacies, aromatic spices, and cozy ambient rooms. Where Fire meets Flavor.
            </p>

            <div className="flex space-x-3.5">
              <a 
                id="footer-insta"
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 bg-[#222] hover:bg-brand-saffron text-[#a8a196] hover:text-bg-primary rounded-full transition-all duration-300"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                id="footer-facebook"
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 bg-[#222] hover:bg-brand-saffron text-[#a8a196] hover:text-bg-primary rounded-full transition-all duration-300"
                aria-label="Facebook Link"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                id="footer-email"
                href="mailto:reservations@saffronsmoke.com" 
                className="p-2.5 bg-[#222] hover:bg-brand-saffron text-[#a8a196] hover:text-bg-primary rounded-full transition-all duration-300"
                aria-label="Email Address Link"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Addresses Column */}
          <div className="space-y-5">
            <h4 className="font-serif text-white tracking-widest text-sm uppercase font-bold border-l-2 border-brand-saffron pl-3">Location Details</h4>
            <div className="space-y-3.5 text-xs md:text-sm font-light">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-5 h-5 text-brand-saffron-light shrink-0" />
                <span className="leading-snug">
                  42 Golden Square, Soho<br />
                  London, W1F 9LD
                </span>
              </div>
              <p className="text-[11px] text-[#8a8377] pl-7">
                Underground Tubes: Piccadilly Circus or Oxford Circus (5-minute stroll).
              </p>
              <div className="flex items-center space-x-2.5 pt-2">
                <Phone className="w-4 h-4 text-brand-saffron-light shrink-0" />
                <span className="font-mono text-white font-medium">+44 20 7946 0831</span>
              </div>
            </div>
          </div>

          {/* Service Hours Column */}
          <div className="space-y-5">
            <h4 className="font-serif text-white tracking-widest text-sm uppercase font-bold border-l-2 border-brand-saffron pl-3">Opening Hours</h4>
            <div className="space-y-2.5 text-xs md:text-sm font-light font-mono">
              <div className="flex justify-between border-b border-white/[0.04] pb-1.5">
                <span>MONDAY - THURSDAY</span>
                <span className="text-white font-bold">12:00 - 23:00</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-1.5">
                <span>FRIDAY - SATURDAY</span>
                <span className="text-white font-bold text-brand-saffron-light">12:00 - 00:00</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-1.5">
                <span>SUNDAY BRUNCH</span>
                <span className="text-white font-bold">11:30 - 22:30</span>
              </div>
              <p className="text-[10px] text-[#8a8377] font-sans">
                *Kitchen closes 45 minutes prior to front doors shutting.
              </p>
            </div>
          </div>

          {/* Newsletter signup column */}
          <div className="space-y-5">
            <h4 className="font-serif text-white tracking-widest text-sm uppercase font-bold border-l-2 border-brand-saffron pl-3">Ember Dispatch</h4>
            <p className="text-xs font-light text-[#9c9485] leading-relaxed">
              Subscribe to uncover secret wine pairings, private tastings, and reservations priority dates before anyone else.
            </p>

            <form id="newsletter-form" onSubmit={handleNewsletterSubmit} className="space-y-2 relative">
              <div className="flex">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your Email" 
                  required
                  className="w-full bg-[#1e1e1e] border border-white/10 px-4 py-2.5 rounded-l text-xs text-brand-cream focus:outline-none focus:border-brand-saffron"
                />
                <button 
                  id="submit-newsletter"
                  type="submit" 
                  className="bg-brand-saffron text-bg-primary px-4 rounded-r hover:bg-brand-saffron-light transition-colors"
                  aria-label="Subscribe Newsletter"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Newsletter Subscribed success message */}
              <AnimatePresence>
                {newsletterSubscribed && (
                  <motion.div 
                    id="newsletter-toast"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute left-0 top-full mt-2 w-full text-[10px] text-emerald-400 font-mono flex items-center space-x-1.5"
                  >
                    <span>✦ Successfully subscribed to the dispatch list!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Closing details and legal */}
        <div id="footer-bottom-bar" className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#5e584f]">
          <p>© {new Date().getFullYear()} Saffron &amp; Smoke London. All Rights Reserved.</p>
          <div className="flex space-x-5">
            <a href="#nav-anchor" className="hover:text-brand-saffron transition-colors">Privacy Policy</a>
            <a href="#nav-anchor" className="hover:text-brand-saffron transition-colors">Terms of Service</a>
            <a href="#nav-anchor" className="text-brand-saffron-light hover:underline uppercase tracking-widest font-bold">Back to Top ↑</a>
          </div>
        </div>

      </footer>

    </div>
  );
}

