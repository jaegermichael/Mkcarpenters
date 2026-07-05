import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, MessageCircle, Phone, Mail, Instagram, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    category: 'EXPERT CARPENTRY',
    titleLine1: 'HANDCRAFTED',
    titleLine2: 'FURNITURE',
    highlightWord: 'solid hardwood',
    description: 'We deliver bespoke, hand-crafted solid hardwood furniture. From heritage dining tables to office desks, each piece is designed to stand the test of generations in Zimbabwe.',
    image: '/src/assets/images/Hero.jpg',
    location: 'Harare Workshop',
    label: 'Custom Furniture'
  },
  {
    id: 2,
    category: 'LUXURY KITCHENS',
    titleLine1: 'BESPOKE KITCHEN',
    titleLine2: 'CUPBOARDS',
    highlightWord: 'modern cabinets',
    description: 'Transform your culinary space with custom-fitted modern cabinets. We combine deep walnut panels, soft-close hardware, and bespoke stone surfaces seamlessly.',
    image: '/src/assets/images/670969419_122277584018017601_4374921876692496676_n.jpg',
    location: 'Borrowdale, Harare',
    label: 'Kitchen Cupboards'
  },
  {
    id: 3,
    category: 'MASTER CABINETRY',
    titleLine1: 'BUILT-IN',
    titleLine2: 'WARDROBES',
    highlightWord: 'floor-to-ceiling',
    description: 'Maximize your dressing area with luxury floor-to-ceiling wardrobe systems. Featuring custom drawers, mahogany dividers, and sleek embedded LED warm lighting profiles.',
    image: '/src/assets/images/671151715_122277620282017601_5377273333945561276_n.jpg',
    location: 'Glen Lorne, Harare',
    label: 'Bespoke Wardrobes'
  },
  {
    id: 4,
    category: 'STRUCTURAL TIMBER',
    titleLine1: 'ROOF TRUSS',
    titleLine2: 'STRUCTURES',
    highlightWord: 'engineered timber',
    description: 'High-precision design and installation of engineered timber roof frameworks, rafters, and timber joists, manufactured to rigid Zimbabwean building standards.',
    image: '/src/assets/images/672072120_122277620186017601_8849540484521759648_n.jpg',
    location: 'Chishawasha Hills, Harare',
    label: 'Timber Roofing'
  },
  {
    id: 5,
    category: 'BUILDING EXCELLENCE',
    titleLine1: 'ROOF &',
    titleLine2: 'STRUCTURES',
    highlightWord: 'precision craftsmanship',
    description: 'Our roofing and structural timber work blends precise engineering with durable materials, delivering a reliable finish that looks exceptional from every angle.',
    image: '/src/assets/images/Hero3.jpg',
    location: 'Harare Suburbs',
    label: 'Roofing Projects'
  },
  {
    id: 6,
    category: 'FURNITURE WORKSHOP',
    titleLine1: 'FINE WOOD',
    titleLine2: 'JOINERY',
    highlightWord: 'custom creation',
    description: 'From custom cabinetry to elegant tables, our joinery workshop brings every design to life with thoughtful detailing and premium finishes.',
    image: '/src/assets/images/Hero.jpg',
    location: 'Workshop Gallery',
    label: 'Furniture Craft'
  }
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay timer: changes slide every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const activeSlide = SLIDES[activeIndex];

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectSlide = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950 pt-20"
    >
      {/* Immersive Background Images with cross-fade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.label}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.65, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {/* Gradients to recreate the deep vignette cinematic style */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-neutral-950/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-neutral-950/10"></div>
        {/* Top shadow gradient beneath header */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-neutral-950/80 to-transparent"></div>
      </div>

      {/* Decorative Wood Ring Accents */}
      <div className="absolute -top-12 -right-12 w-96 h-96 rounded-full border border-red-500/5 pointer-events-none z-10 hidden lg:block"></div>
      <div className="absolute -bottom-24 -left-24 w-128 h-128 rounded-full border border-red-500/5 pointer-events-none z-10 hidden lg:block"></div>

      {/* Primary Layout Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 md:pb-32 text-left w-full flex flex-col md:flex-row md:items-center justify-between min-h-[calc(100vh-5rem)]">
        
        {/* Left Side: Immersive Headline, Highlighted Subtitle, Cedar Action Button */}
        <div className="max-w-2xl md:pr-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 md:space-y-6"
            >
              {/* Category Subtitle */}
              <span className="text-xs sm:text-sm uppercase tracking-[0.25em] font-mono text-red-500 font-bold block">
                {activeSlide.category}
              </span>

              {/* Headline - Mixed Style: Solid + Stroke */}
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] text-white">
                <span className="block mb-1">{activeSlide.titleLine1}</span>
                <span className="block text-transparent [-webkit-text-stroke:1px_#dc2626] sm:[-webkit-text-stroke:1.5px_#dc2626] hover:[-webkit-text-stroke:1.5px_#ef4444] transition-all duration-300">
                  {activeSlide.titleLine2}
                </span>
              </h1>

              {/* Description Paragraph with inline styling highlights */}
              <p className="font-sans text-neutral-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-light">
                {activeSlide.description.split(activeSlide.highlightWord).map((text, idx, arr) => (
                  <React.Fragment key={idx}>
                    {text}
                    {idx < arr.length - 1 && (
                      <span className="text-red-400 font-medium border-b border-red-500/30">
                        {activeSlide.highlightWord}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Action buttons mirroring the earthy cedar/brown layout */}
          <div className="mt-8 md:mt-10 flex flex-wrap gap-4" id="hero-actions">
              <button
                onClick={() => scrollToSection('#contact')}
                className="px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-sans text-sm sm:text-base font-bold rounded-xl transition-all shadow-lg shadow-neutral-950/40 hover:shadow-red-900/20 flex items-center justify-center space-x-2.5 group transform hover:-translate-y-0.5 cursor-pointer border border-red-500/20"
            >
              <span>Start Now</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('#portfolio')}
              className="px-6 py-3.5 border border-neutral-800 hover:border-neutral-600 bg-neutral-950/40 hover:bg-neutral-900/60 text-neutral-300 font-sans text-sm sm:text-base font-medium rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Explore Works</span>
            </button>
          </div>
        </div>

        {/* Right / Bottom-Right: Sliders & Horizontal Preview Deck */}
        <div className="mt-12 md:mt-0 flex flex-col items-start md:items-end justify-end md:max-w-md lg:max-w-xl w-full">
          {/* Thumbnails row */}
          <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-4 w-full pl-10 sm:pl-16 lg:pl-20 pr-3 sm:pr-4 scrollbar-none justify-start md:justify-end">
            {SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  onClick={() => handleSelectSlide(index)}
                  className={`relative flex-shrink-0 min-w-[7rem] w-28 h-18 sm:w-36 sm:h-22 rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer text-left group
                    ${isActive 
                      ? 'border-red-500 scale-105 shadow-xl ring-2 ring-red-500/20' 
                      : 'border-neutral-800 hover:border-neutral-600 opacity-60 hover:opacity-100'
                    }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark backdrop overlay */}
                  <div className="absolute inset-0 bg-neutral-950/50 group-hover:bg-neutral-950/30 transition-colors"></div>
                  
                  {/* Glassy slider tag on active */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-white font-bold truncate">
                      {slide.label}
                    </p>
                  </div>
                  
                  {isActive && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Far Right Edge: Vertically Aligned Location Tag, Slider Line & Minimal Contacts */}
      <div className="absolute right-0 top-1/4 bottom-1/4 w-16 hidden lg:flex flex-col items-center justify-between border-l border-neutral-800/40 z-30">
        
        {/* Step Indicator/Line */}
        <div className="flex flex-col items-center space-y-2">
          <span className="text-[10px] font-mono text-neutral-500">01</span>
          <div className="relative w-[1.5px] h-24 bg-neutral-800/80 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 right-0 bg-red-500 rounded-full"
              initial={{ height: '25%' }}
              animate={{ 
                height: `${((activeIndex + 1) / SLIDES.length) * 100}%` 
              }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <span className="text-[10px] font-mono text-neutral-500">04</span>
        </div>

        {/* Rotated Active Location text */}
        <div className="rotate-90 origin-center py-8 my-8 whitespace-nowrap">
          <AnimatePresence mode="wait">
            <motion.span
              key={activeSlide.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xs uppercase tracking-[0.2em] font-mono text-neutral-400 font-semibold"
            >
              {activeSlide.location}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Clean, minimalist floating micro-social icons */}
        <div className="flex flex-col items-center space-y-4">
          <a
            href="https://wa.me/263773123456"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-red-500 transition-colors"
            title="WhatsApp Support"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href="tel:+263773123456"
            className="text-neutral-500 hover:text-amber-500 transition-colors"
            title="Call Us"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href="mailto:info@mkcarpenters.co.zw"
            className="text-neutral-500 hover:text-amber-500 transition-colors"
            title="Email Inquiries"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Elegant, minimalist bottom footer watermark aligned with left content */}
      <div className="absolute bottom-6 left-6 md:left-12 z-20 hidden md:flex items-center space-x-3 pointer-events-none">
        <span className="text-[10px] font-mono tracking-widest text-neutral-500/80">@mk_carpenters_zw</span>
        <div className="w-6 h-[1px] bg-neutral-800"></div>
        <span className="text-[10px] font-mono tracking-widest text-neutral-500/60">HARARE, ZIMBABWE</span>
      </div>

      {/* Floating Scroll down overlay indicator in center */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <button
          onClick={() => scrollToSection('#about')}
          className="group flex flex-col items-center text-neutral-500 hover:text-red-500 transition-all cursor-pointer"
          aria-label="Scroll down"
        >
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] font-mono mb-1 group-hover:tracking-[0.35em] transition-all duration-300">
            Scroll to discover
          </span>
          <div className="w-5 h-8 rounded-full border border-neutral-800 group-hover:border-amber-500/50 flex justify-center p-1 transition-colors">
            <motion.div 
              className="w-1 h-1.5 rounded-full bg-neutral-500 group-hover:bg-red-500"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            />
          </div>
        </button>
      </div>
    </section>
  );
}

