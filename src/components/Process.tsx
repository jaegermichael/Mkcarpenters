import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import { MessageSquare, ScanLine, FileEdit, Construction, PackageCheck, ShieldCheck } from 'lucide-react';

const processIcons = [
  MessageSquare,
  ScanLine,
  FileEdit,
  Construction,
  PackageCheck,
  ShieldCheck
];

interface CardProps {
  step: typeof PROCESS_STEPS[0];
  isEven: boolean;
  isMobile?: boolean;
}

const TextCard = ({ step, isEven, isMobile = false }: CardProps) => (
  <motion.div
    initial={{ opacity: 0, x: isMobile ? 0 : (isEven ? -25 : 25), y: isMobile ? 15 : 0 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.6 }}
    className="bg-neutral-950 border border-neutral-800 rounded-2xl max-w-lg text-left shadow-lg relative overflow-hidden w-full"
  >
    {/* Image for mobile view only */}
    <div className="block md:hidden w-full h-48 overflow-hidden relative">
      <img
        src={step.image}
        alt={step.title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-90"></div>
    </div>

    {/* Content Container */}
    <div className="p-6 md:p-8">
      {/* Decorative side triangle on desktop */}
      {!isMobile && (
        <div className={`absolute top-8 w-4 h-4 bg-neutral-950 border-neutral-800 rotate-45 hidden md:block
          ${isEven 
            ? '-right-2 border-t border-r' 
            : '-left-2 border-b border-l'
          }`}
        ></div>
      )}

      <div className="flex items-center justify-between mb-4">
        <span className="text-xs uppercase tracking-wider font-mono text-amber-500 font-bold">
          STEP 0{step.number}
        </span>
        {step.timeframe && (
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-400 font-semibold">
            {step.timeframe}
          </span>
        )}
      </div>

      <h3 className="font-display text-lg md:text-xl font-bold text-white mb-2.5">
        {step.title}
      </h3>
      <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
        {step.description}
      </p>
    </div>
  </motion.div>
);

const ImageCard = ({ step, isEven }: { step: typeof PROCESS_STEPS[0]; isEven: boolean }) => (
  <motion.div
    initial={{ opacity: 0, x: isEven ? 25 : -25 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.6 }}
    className="w-full max-w-lg aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 shadow-lg group relative"
  >
    <img
      src={step.image}
      alt={step.title}
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
    {/* Elegant dark gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent"></div>
    {/* Glassy badge with Step Number */}
    <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-neutral-800/80 text-[10px] font-mono text-neutral-400">
      0{step.number}
    </div>
  </motion.div>
);

export default function Process() {
  return (
    <section id="process" className="py-24 bg-neutral-900 border-t border-b border-neutral-800/40 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
            HOW WE WORK
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none">
            Our Seamless <span className="text-amber-500">6-Step Process</span>
          </h2>
          <p className="font-sans text-base text-neutral-400 mt-4 leading-relaxed font-light">
            We follow a reliable, structured approach from the first conceptual drawing to the final inspection, guaranteeing flawless custom results with clear communication.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative" id="timeline-container">
          
          {/* Vertical Center Track (hidden on mobile) */}
          <div className="absolute left-4 md:left-1/2 top-10 bottom-10 w-[2px] bg-gradient-to-b from-amber-500/20 via-amber-500/50 to-amber-500/20 -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12 md:space-y-20">
            {PROCESS_STEPS.map((step, idx) => {
              const IconComponent = processIcons[idx] || MessageSquare;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.number}
                  className="flex flex-col md:flex-row items-center md:items-stretch relative"
                  id={`timeline-step-${step.number}`}
                >
                  
                  {/* Timeline Node Icon (positioned precisely on center track) */}
                  <div className="absolute left-4 md:left-1/2 top-4 md:top-1/2 md:-translate-y-1/2 -translate-x-1/2 z-20">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neutral-950 border-2 border-amber-500 flex items-center justify-center text-amber-500 shadow-xl shadow-amber-950/20">
                      <IconComponent className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                  </div>

                  {/* Left Column (Desktop-only for Image, Desktop+Mobile for Text when isEven) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-16 flex ${
                    isEven 
                      ? 'md:justify-end' 
                      : 'hidden md:flex md:justify-end'
                  }`}>
                    {isEven ? (
                      <TextCard step={step} isEven={true} />
                    ) : (
                      <ImageCard step={step} isEven={false} />
                    )}
                  </div>

                  {/* Right Column (Desktop-only for Image, Desktop+Mobile for Text when !isEven) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-16 flex ${
                    !isEven 
                      ? 'md:justify-start' 
                      : 'hidden md:flex md:justify-start'
                  }`}>
                    {!isEven ? (
                      <TextCard step={step} isEven={false} />
                    ) : (
                      <ImageCard step={step} isEven={true} />
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
