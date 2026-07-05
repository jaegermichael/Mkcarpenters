import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data';
import { PortfolioItem } from '../types';
import { Eye, MapPin, X, ChevronLeft, ChevronRight, Sparkles, AlertCircle } from 'lucide-react';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [beforeAfterStates, setBeforeAfterStates] = useState<Record<string, boolean>>({});

  // Categories available
  const categories = ['All', 'Kitchens', 'Wardrobes', 'Furniture', 'Roofing Projects', 'Commercial Projects'];

  // Filter items based on category
  const filteredProjects = selectedCategory === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter(proj => proj.category === selectedCategory);

  // Toggle before/after image for a project
  const toggleBeforeAfter = (projectId: string) => {
    setBeforeAfterStates(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  // Lightbox navigation
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === 0 ? filteredProjects.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev === filteredProjects.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  // Listen to keyboard for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(prev => (prev === 0 ? filteredProjects.length - 1 : (prev ?? 0) - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex(prev => (prev === filteredProjects.length - 1 ? 0 : (prev ?? 0) + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredProjects]);

  return (
    <section id="portfolio" className="py-24 bg-neutral-900 relative">
      <div className="absolute inset-0 bg-radial-gradient from-neutral-900 via-neutral-900 to-neutral-950 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
            OUR GALLERY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none">
            Masterpieces of <span className="text-amber-500">Fine Woodwork</span>
          </h2>
          <p className="font-sans text-base text-neutral-400 mt-4 leading-relaxed font-light">
            Browse through some of our premium projects completed across Zimbabwe. Toggle the "Before/After" switches on designated cards to see the incredible transformation.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 mb-12" id="portfolio-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setBeforeAfterStates({}); // Reset image toggle states on filter
              }}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/10'
                  : 'bg-neutral-800/60 text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isShowingBefore = beforeAfterStates[project.id] || false;
              const currentImg = (isShowingBefore && project.beforeImage) ? project.beforeImage : project.image;
              const hasBeforeOption = !!project.beforeImage;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-neutral-950/80 rounded-2xl border border-neutral-800/80 overflow-hidden flex flex-col justify-between"
                  id={`project-card-${project.id}`}
                >
                  {/* Image Container with before/after toggle */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 group">
                    
                    {/* Animated Image Swap */}
                    <img
                      src={currentImg}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />

                    {/* Dark gradient vignette over image on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-900/10 to-transparent opacity-100 transition-opacity"></div>

                    {/* BEFORE / AFTER TABS SWITCH OVERLAY */}
                    {hasBeforeOption && (
                      <div className="absolute top-4 left-4 z-20 flex items-center bg-neutral-950/90 backdrop-blur-md p-1 rounded-full border border-neutral-800 shadow-lg">
                        <button
                          onClick={() => toggleBeforeAfter(project.id)}
                          className={`px-3 py-1 text-[10px] font-mono rounded-full font-bold transition-all ${
                            isShowingBefore 
                              ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                              : 'text-neutral-500 hover:text-white'
                          }`}
                        >
                          BEFORE
                        </button>
                        <button
                          onClick={() => toggleBeforeAfter(project.id)}
                          className={`px-3 py-1 text-[10px] font-mono rounded-full font-bold transition-all ${
                            !isShowingBefore 
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                              : 'text-neutral-500 hover:text-white'
                          }`}
                        >
                          AFTER
                        </button>
                      </div>
                    )}

                    {/* Hover interaction button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <button
                        onClick={() => setLightboxIndex(index)}
                        className="w-12 h-12 rounded-full bg-amber-500/90 hover:bg-amber-500 text-neutral-950 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform cursor-pointer"
                        title="Enlarge Image"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Corner category tag */}
                    <span className="absolute bottom-4 right-4 bg-neutral-950/85 backdrop-blur-md text-amber-500 border border-neutral-800 text-[10px] font-mono px-2.5 py-1 rounded-md font-semibold tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Details */}
                  <div className="p-6">
                    <div className="flex items-center space-x-1.5 text-neutral-400 text-xs font-mono mb-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                      <span className="tracking-tight">{project.location}</span>
                    </div>
                    
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="font-sans text-xs text-neutral-400 mt-2.5 leading-relaxed font-light">
                      {project.description}
                    </p>

                    {hasBeforeOption && (
                      <div className="flex items-center space-x-1.5 mt-4 p-2 bg-amber-500/5 rounded-lg border border-amber-500/10 text-[10px] font-mono text-amber-400">
                        <Sparkles className="w-3.5 h-3.5 flex-shrink-0 animate-pulse text-amber-500" />
                        <span>Featured Renovation: Toggle "Before/After" above!</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* LIGHTBOX MODAL */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-neutral-950/98 z-50 flex items-center justify-center p-4 md:p-8"
              id="lightbox"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors hover:bg-neutral-800 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-6 w-12 h-12 rounded-full bg-neutral-900/60 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors hover:bg-neutral-800 z-10 cursor-pointer"
                aria-label="Previous Project"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-6 w-12 h-12 rounded-full bg-neutral-900/60 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors hover:bg-neutral-800 z-10 cursor-pointer"
                aria-label="Next Project"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Container */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-5xl w-full flex flex-col md:flex-row bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl"
              >
                {/* Image panel */}
                <div className="relative flex-1 bg-neutral-950 aspect-[4/3] md:aspect-auto md:max-h-[75vh]">
                  <img
                    src={filteredProjects[lightboxIndex].image}
                    alt={filteredProjects[lightboxIndex].title}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info panel */}
                <div className="w-full md:w-80 p-8 flex flex-col justify-between bg-neutral-900 border-t md:border-t-0 md:border-l border-neutral-800">
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500">
                        {filteredProjects[lightboxIndex].category}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-1 leading-tight">
                        {filteredProjects[lightboxIndex].title}
                      </h3>
                      <div className="flex items-center space-x-1.5 text-neutral-400 text-xs font-mono mt-2">
                        <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        <span>{filteredProjects[lightboxIndex].location}</span>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-neutral-300 leading-relaxed font-light">
                      {filteredProjects[lightboxIndex].description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-neutral-800 flex items-center justify-between text-neutral-500 text-[11px] font-mono">
                    <span>PROJECT {lightboxIndex + 1} OF {filteredProjects.length}</span>
                    <span>MK CARPENTERS</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
