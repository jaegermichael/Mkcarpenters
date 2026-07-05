import { motion } from 'motion/react';
import { CheckCircle2, Award, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function AboutUs() {
  const highlights = [
    {
      title: 'Skilled Craftsmen',
      description: 'Our team comprises highly certified, experienced joiners and carpenters who treat woodcraft as an art.',
      icon: Award,
    },
    {
      title: 'Custom Designs',
      description: 'We do not sell boxed templates. Every cupboard, wardrobe, and table is custom-scaled to your exact room blueprint.',
      icon: Sparkles,
    },
    {
      title: 'Quality Materials',
      description: 'We select choice hardwoods including Zimbabwean Teak, Mukwa, Saligna, and premium structural pine.',
      icon: ShieldCheck,
    },
    {
      title: 'On-Time Delivery',
      description: 'We run a tight operational schedule to complete construction and finish on-site installation on time.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="about" className="py-24 bg-neutral-900 border-t border-neutral-800/40 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Grid of craftsmanship */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative">
              {/* Main Decorative Image */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-neutral-800">
                <img
                  src="/src/assets/images/Hero3.jpg"
                  alt="Fine Wood Joinery Close-up"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-neutral-800 shadow-lg">
                  <img
                    src="/src/assets/images/669620225_122277609620017601_7575890349107756892_n.jpg"
                    alt="Bespoke furniture project"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-neutral-800 shadow-lg">
                  <img
                    src="/src/assets/images/671151715_122277620282017601_5377273333945561276_n.jpg"
                    alt="Custom wardrobe installation"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              {/* Floating absolute badge */}
              <div className="absolute -bottom-6 -right-6 md:right-4 bg-amber-500 text-neutral-950 p-6 rounded-2xl shadow-xl max-w-xs border border-amber-600/20">
                <span className="block font-display text-4xl font-extrabold leading-none">15+</span>
                <span className="block font-sans text-sm font-bold tracking-tight mt-1">
                  Years of Unmatched Timber Craftsmanship in Zimbabwe
                </span>
              </div>
            </div>
            
            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-neutral-950/50 border border-neutral-800/80 p-4 rounded-xl">
                <span className="text-amber-500 font-bold block text-lg">100% Genuine</span>
                <p className="text-xs text-neutral-400 mt-1">Zimbabwean Teak, Mukwa & Pine hardwoods.</p>
              </div>
              <div className="bg-neutral-950/50 border border-neutral-800/80 p-4 rounded-xl">
                <span className="text-amber-500 font-bold block text-lg">Guaranteed</span>
                <p className="text-xs text-neutral-400 mt-1">Comprehensive quality warranty on fittings.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Description & Highlights */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
                WHO WE ARE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none mb-6">
                Committed to the Fine Art of <br />
                <span className="text-amber-500">Premium Woodworking</span>
              </h2>
              <div className="space-y-4 font-sans text-base text-neutral-300 font-light leading-relaxed">
                <p>
                  At <strong>MK Carpenters</strong>, we believe wood is more than just raw material—it is a living asset that, when handled with expert skill, brings unparalleled warmth, luxury, and structure to any space. Based in Harare, we have established a solid reputation across Zimbabwe for producing woodwork of exceptional durability and beauty.
                </p>
                <p>
                  From masterfully fitted modern kitchen cupboards to robust, engineered roofing timber structures, our commitment is absolute. We combine advanced carpentry techniques with traditional hands-on joinery secrets to ensure every joint, seam, and finish stands the test of time.
                </p>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-neutral-800/80">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex space-x-3.5">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mt-1">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="font-sans text-sm text-neutral-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
