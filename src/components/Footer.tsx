import React from 'react';
import { Hammer, Facebook, Instagram, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Why Choose Us', href: '#why-choose' },
    { name: 'Our Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  const popularServices = [
    { name: 'Kitchen Cupboards', href: '#services' },
    { name: 'Built-in Wardrobes', href: '#services' },
    { name: 'Custom Furniture', href: '#services' },
    { name: 'Roofing Structures', href: '#services' },
    { name: 'Ceiling Installation', href: '#services' },
  ];

  return (
    <footer className="bg-neutral-950 text-neutral-400 font-sans text-sm border-t border-neutral-900 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-neutral-900">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-3 focus:outline-none"
              id="footer-logo"
            >
              <div className="w-12 h-12 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-md">
                <img
                  src="/src/assets/images/logo.png"
                  alt="MK Carpenters logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-white block">
                  MK <span className="text-amber-500">CARPENTERS</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-amber-500/70 block leading-none">
                  Zimbabwe
                </span>
              </div>
            </a>

            <p className="font-sans text-xs leading-relaxed font-light text-neutral-500">
              MK Carpenters delivers bespoke joinery, master cabinetry, and structural timber installations across Harare and Zimbabwe. Built on decades of collective craftsmanship.
            </p>

            {/* Social profiles */}
            <div className="flex items-center space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:text-amber-500 hover:border-amber-500/50 transition-colors"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:text-amber-500 hover:border-amber-500/50 transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-5">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-amber-500 transition-colors text-xs font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="space-y-5">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Popular Services
            </h4>
            <ul className="space-y-2.5">
              {popularServices.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    onClick={(e) => handleLinkClick(e, service.href)}
                    className="hover:text-amber-500 transition-colors text-xs font-medium"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary Column */}
          <div className="space-y-5">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Our Offices
            </h4>
            <ul className="space-y-3.5 text-xs text-neutral-500">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Stand 1928, Graniteside Industrial Area, Harare, Zimbabwe</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <a href="tel:+263772454545" className="hover:text-white transition-colors">
                  +263 77 245 4545
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <a href="mailto:info@mkcarpenters.co.zw" className="hover:text-white transition-colors">
                  info@mkcarpenters.co.zw
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            &copy; {currentYear} MK Carpenters Zimbabwe. All rights reserved. 
            <span className="block sm:inline sm:ml-2">Crafted with precision & excellence.</span>
          </p>

          <button
            onClick={handleScrollToTop}
            className="px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-amber-500 text-neutral-500 hover:text-amber-500 transition-all text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5 focus:outline-none cursor-pointer"
            title="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4.5 h-4.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
