import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES_DATA } from '../data';
import {
  Armchair,
  ChefHat,
  Layers,
  Briefcase,
  Home,
  Grid,
  DoorOpen,
  Store,
  Hammer,
  Wrench,
  ArrowRight,
  Check
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Armchair,
  ChefHat,
  Layers,
  Briefcase,
  Home,
  Grid,
  DoorOpen,
  Store,
  Hammer,
  Wrench
};

export default function Services() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const scrollToContactWithService = (serviceTitle: string) => {
    // Select the service select box and update it if possible
    const selectEl = document.getElementById('quote-service') as HTMLSelectElement;
    if (selectEl) {
      selectEl.value = serviceTitle;
      // Trigger native change event so React form state updates
      const event = new Event('change', { bubbles: true });
      selectEl.dispatchEvent(event);
    }

    const element = document.querySelector('#contact');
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
    <section id="services" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Decorative ambient background lights */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-amber-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
            WHAT WE DO
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none">
            Professional Woodworking & <br />
            <span className="text-amber-500">Carpentry Solutions</span>
          </h2>
          <p className="font-sans text-base text-neutral-400 mt-4 leading-relaxed font-light">
            We deliver master-level precision across residential and commercial carpentry fields. 
            Click on any service card to view specific features and request custom fittings.
          </p>
        </div>

        {/* Services Image Grid */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <img
              src="/src/assets/images/670969419_122277584018017601_4374921876692496676_n.jpg"
              alt="Modern kitchen cupboards"
              className="w-full h-44 sm:h-52 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <img
              src="/src/assets/images/671151715_122277620282017601_5377273333945561276_n.jpg"
              alt="Custom wardrobe installation"
              className="w-full h-44 sm:h-52 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <img
              src="/src/assets/images/669620225_122277609620017601_7575890349107756892_n.jpg"
              alt="Bespoke furniture"
              className="w-full h-44 sm:h-52 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <img
              src="/src/assets/images/672072120_122277620186017601_8849540484521759648_n.jpg"
              alt="Timber roofing structure"
              className="w-full h-44 sm:h-52 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = iconMap[service.iconName] || Hammer;
            const isSelected = activeCard === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`group relative rounded-2xl border bg-neutral-900 p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isSelected 
                    ? 'border-amber-500/50 shadow-xl shadow-amber-500/5 -translate-y-1' 
                    : 'border-neutral-800/80 hover:border-neutral-700'
                }`}
                id={`service-${service.id}`}
              >
                {/* Accent background line on active card */}
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-300 ${
                  isSelected ? 'opacity-100' : 'opacity-0'
                }`}></div>

                <div>
                  {/* Icon Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isSelected 
                        ? 'bg-amber-500 text-neutral-950' 
                        : 'bg-neutral-800/60 text-amber-500 group-hover:bg-amber-500/10 group-hover:text-amber-400'
                    }`}>
                      <IconComponent className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <span className="text-xs font-mono text-neutral-600 group-hover:text-amber-500/50 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-400 mt-2.5 leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Details bullet list */}
                  <div className={`mt-5 pt-5 border-t border-neutral-800 transition-all duration-300 overflow-hidden ${
                    isSelected ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <h4 className="text-xs uppercase tracking-wider font-mono text-amber-500 mb-2 font-semibold">
                      Included features:
                    </h4>
                    <ul className="space-y-1.5">
                      {service.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start text-xs text-neutral-300 font-sans">
                          <Check className="w-3.5 h-3.5 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Button */}
                <div className="mt-6 pt-4 border-t border-neutral-800/50 flex items-center justify-between">
                  <button
                    onClick={() => scrollToContactWithService(service.title)}
                    className="text-xs font-mono uppercase tracking-wider text-amber-500 hover:text-amber-400 transition-colors flex items-center space-x-1 focus:outline-none"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <span className="text-[10px] font-mono text-neutral-500">Zimbabwe</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
