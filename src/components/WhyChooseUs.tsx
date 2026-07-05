import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_DATA } from '../data';
import { Award, Compass, DollarSign, Trees, Sliders, Clock, Hammer } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  Compass,
  DollarSign,
  Trees,
  Sliders,
  Clock
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Structural lines representing wood rafters or technical blueprints */}
      <div className="absolute inset-y-0 left-10 w-[1px] bg-neutral-900 pointer-events-none hidden lg:block"></div>
      <div className="absolute inset-y-0 right-10 w-[1px] bg-neutral-900 pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
            THE MK STANDARD
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none">
            Why Choose <span className="text-amber-500">MK Carpenters</span>?
          </h2>
          <p className="font-sans text-base text-neutral-400 mt-4 leading-relaxed font-light">
            We hold ourselves to the absolute highest benchmark of joinery and woodworking quality. Here is the commitment we bring to every home and business client across Zimbabwe.
          </p>
        </div>

        {/* Section image highlight */}
        <div className="mb-16 rounded-[2rem] overflow-hidden border border-neutral-800 shadow-2xl max-w-5xl mx-auto">
          <img
            src="/src/assets/images/Hero.jpg"
            alt="MK Carpentry project showcase"
            className="w-full h-72 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="bg-neutral-950/85 p-6 text-center">
            <p className="text-sm text-neutral-300 leading-relaxed font-light">
              A snapshot from our latest workmanship, showing premium roof finishes and elegant hardwood detail work in one of our bespoke residential builds.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="why-choose-grid">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            const IconComponent = iconMap[item.iconName] || Hammer;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group p-8 rounded-2xl bg-neutral-900/60 border border-neutral-800/60 hover:border-amber-500/30 transition-all duration-300 hover:bg-neutral-900 flex flex-col justify-between"
                id={`why-card-${item.id}`}
              >
                <div>
                  {/* Decorative corner tag or accent index */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/5 group-hover:bg-amber-500/10 border border-amber-500/10 group-hover:border-amber-500/20 flex items-center justify-center text-amber-500 transition-colors">
                      <IconComponent className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="text-xs font-mono text-neutral-700 font-bold group-hover:text-amber-500/30 transition-colors">
                      [0{idx + 1}]
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="font-sans text-sm text-neutral-400 mt-3 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Micro joint design at bottom of each card to mimic joinery */}
                <div className="mt-8 pt-4 border-t border-neutral-800/40 flex items-center justify-between text-neutral-600 text-[9px] font-mono group-hover:text-amber-500/50 transition-colors">
                  <span>PRECISION TOLERANCE</span>
                  <span>100% RELIABLE</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
