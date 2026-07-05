import React, { useState, useEffect } from 'react';
import { Hammer, Menu, X, Phone, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Why Choose Us', href: '#why-choose' },
    { name: 'Our Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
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

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-950/95 backdrop-blur-md shadow-lg border-b border-neutral-800/60 py-3'
          : 'bg-gradient-to-b from-neutral-950/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            className="flex items-center space-x-3 group focus:outline-none"
            id="logo"
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-md shadow-amber-900/20 group-hover:shadow-amber-500/25 transition-shadow">
              <img
                src="/src/assets/images/logo.png"
                alt="MK Carpenters logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-xl font-bold tracking-tight text-white block">
                MK <span className="text-amber-500">CARPENTERS</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-amber-500/70 block leading-none">
                Zimbabwe
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm font-medium text-neutral-300 hover:text-amber-500 transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+263772100200"
              className="flex items-center space-x-2 text-neutral-300 hover:text-amber-500 font-sans text-sm font-semibold transition-colors"
              id="header-phone"
            >
              <Phone className="w-4 h-4 text-amber-500" />
              <span>+263 77 245 4545</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-sans text-sm font-bold rounded-lg transition-all shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 flex items-center space-x-1.5 hover:translate-x-0.5 transform duration-200"
              id="header-cta"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-3">
            <a
              href="tel:+263772454545"
              className="w-10 h-10 rounded-lg border border-neutral-800 flex items-center justify-center text-amber-500 hover:bg-neutral-900 transition-colors"
              aria-label="Call MK Carpenters"
              id="mobile-phone-shortcut"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 rounded-lg border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-neutral-900 focus:outline-none transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <div
        id="mobile-nav-panel"
        className={`fixed inset-x-0 top-[65px] bg-neutral-950/98 backdrop-blur-lg border-b border-neutral-800/80 transition-all duration-300 transform origin-top lg:hidden ${
          isMobileMenuOpen ? 'scale-y-100 opacity-100 visible' : 'scale-y-95 opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 py-6 space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-4 py-3 font-sans text-base font-semibold text-neutral-200 hover:text-amber-500 hover:bg-neutral-900/50 rounded-lg transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-neutral-800/80 space-y-4 px-4">
            <div className="flex items-center space-x-3 text-neutral-300">
              <Phone className="w-5 h-5 text-amber-500" />
              <div>
                <span className="block text-xs text-neutral-500 font-mono">CALL US DIRECTLY</span>
                <a href="tel:+263772454545" className="text-base font-bold hover:text-amber-500">
                  +263 77 245 4545
                </a>
              </div>
            </div>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-neutral-950 text-center font-sans font-bold rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
