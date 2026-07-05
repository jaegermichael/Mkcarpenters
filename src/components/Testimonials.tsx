import { motion } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
            TESTIMONIALS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none">
            Trusted by Zimbabwean <br />
            <span className="text-amber-500">Homes & Businesses</span>
          </h2>
          <p className="font-sans text-base text-neutral-400 mt-4 leading-relaxed font-light">
            We are proud to serve families, interior designers, and leading commercial contractors with flawless carpentry results. Here is what some of our clients have to say.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-grid">
          {TESTIMONIALS_DATA.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group p-8 rounded-2xl bg-neutral-900 border border-neutral-800/80 hover:border-amber-500/25 transition-all duration-300 relative flex flex-col justify-between"
              id={`testimonial-card-${testimonial.id}`}
            >
              {/* Giant quote watermark */}
              <div className="absolute top-6 right-8 text-neutral-800/50 group-hover:text-amber-500/10 transition-colors pointer-events-none">
                <Quote className="w-12 h-12 stroke-[1.5]" />
              </div>

              {/* Main Content */}
              <div className="space-y-5">
                {/* Star rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-neutral-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment quote */}
                <p className="font-sans text-sm text-neutral-300 leading-relaxed font-light italic relative z-10">
                  "{testimonial.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-8 pt-6 border-t border-neutral-800/60 flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-neutral-800 group-hover:border-amber-500/40 transition-colors flex-shrink-0 bg-neutral-900">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-white leading-tight">
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[11px] text-amber-500/90 tracking-tight mt-0.5">
                    {testimonial.role} &bull; <span className="text-neutral-500">{testimonial.location}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Trust Banner */}
        <div className="mt-16 bg-neutral-900 border border-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
          <div>
            <h4 className="font-display text-base font-bold text-white">Join our list of satisfied clients today</h4>
            <p className="font-sans text-xs text-neutral-400 mt-1 leading-relaxed">
              We provide free site visits and full-scale quotes across Harare, Bulawayo, Mutare, and other areas.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-amber-500 border border-amber-500/20 hover:border-amber-500 text-xs font-mono uppercase tracking-wider rounded-lg transition-colors flex-shrink-0"
          >
            Schedule a Site Visit
          </a>
        </div>

      </div>
    </section>
  );
}
