import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  Sparkles,
  ArrowRight,
  Hammer
} from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    whatsappEnabled: true,
    service: 'Kitchen Cupboards',
    dimensions: '',
    location: 'Harare',
    description: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call or quote submission
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      whatsappEnabled: true,
      service: 'Kitchen Cupboards',
      dimensions: '',
      location: 'Harare',
      description: ''
    });
    setFormSubmitted(false);
  };

  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113915.22851410408!2d31.002271842880053!3d-17.82485817812234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4e70aa44e3b%3A0xe54e38e68cfb0485!2sHarare%2C%20Zimbabwe!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus";

  return (
    <section id="contact" className="bg-neutral-900 text-white relative">
      
      {/* ==================== CTA SECTION BANNER ==================== */}
      <div className="py-20 bg-gradient-to-br from-amber-950 via-neutral-950 to-neutral-950 border-t border-b border-neutral-800 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-mono text-amber-400"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>ZIMBABWE'S PREFERRED CARPENTERS</span>
          </motion.div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Ready to Bring Your <span className="text-amber-500">Vision to Life?</span>
          </h2>
          
          <p className="font-sans text-neutral-300 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Whether you need custom furniture, kitchen cupboards, wardrobes, or commercial woodwork, MK Carpenters is ready to deliver exceptional results.
          </p>
          
          <div className="pt-4">
            <button
              onClick={() => {
                const element = document.querySelector('#quote-form-container');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-sans font-bold text-sm uppercase tracking-wider rounded-xl transition-all shadow-md shadow-amber-500/15 flex items-center justify-center space-x-2 mx-auto cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================== MAIN CONTACT DETAILS & FORM ==================== */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Contact details & Map */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-500 block mb-3">
                FIND US
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Get in Touch with our Woodworking Experts
              </h3>
              <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
                Have questions about materials, timber thickness, pricing, or turnaround times? Speak to us directly. We are responsive and always ready to consult.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl mb-8">
              <img
                src="/src/assets/images/Hero3.jpg"
                alt="MK Carpenters site work"
                className="w-full h-56 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Quick Contact Info Cards */}
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-center space-x-4 p-5 rounded-xl bg-neutral-950/50 border border-neutral-800">
                <div className="w-11 h-11 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-neutral-500">CALL OR WHATSAPP</span>
                  <a href="tel:+263772454545" className="block text-sm font-bold text-white hover:text-amber-500 transition-colors">
                    +263 77 245 4545
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-4 p-5 rounded-xl bg-neutral-950/50 border border-neutral-800">
                <div className="w-11 h-11 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-neutral-500">EMAIL ENQUIRIES</span>
                  <a href="mailto:info@mkcarpenters.co.zw" className="block text-sm font-bold text-white hover:text-amber-500 transition-colors">
                    info@mkcarpenters.co.zw
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4 p-5 rounded-xl bg-neutral-950/50 border border-neutral-800">
                <div className="w-11 h-11 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-neutral-500">WORKSHOP ADDRESS</span>
                  <p className="text-sm font-bold text-white">
                    Stand 1928, Graniteside Industrial Area, Harare, Zimbabwe
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="space-y-3">
              <span className="block text-xs font-mono uppercase tracking-widest text-neutral-500 font-bold">
                OUR HARARE WORKSHOP LOCATION
              </span>
              <div className="w-full h-64 rounded-2xl overflow-hidden border border-neutral-800 shadow-lg relative bg-neutral-950">
                <iframe
                  title="MK Carpenters Google Map"
                  src={mapUrl}
                  className="w-full h-full border-0 grayscale opacity-80 contrast-125"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Column: Quote Estimator Form Container */}
          <div className="lg:col-span-7" id="quote-form-container">
            <div className="bg-neutral-950 border border-neutral-800 p-8 rounded-2xl shadow-xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>

              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">
                        QUOTATION ESTIMATOR
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                        Request a Free Consultation
                      </h3>
                      <p className="font-sans text-xs text-neutral-400 mt-1.5 leading-relaxed font-light">
                        Fill in your custom specifications below. Our senior carpenters will compute an estimate and schedule a measurements appointment.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Grid Name + Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="name" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g. John Doe"
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500 transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="email" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="e.g. john@gmail.com"
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500 transition-colors"
                          />
                        </div>
                      </div>

                      {/* Phone + Whatsapp checkbox */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="phone" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. +263 77 123 4567"
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500 transition-colors"
                          />
                        </div>

                        <div className="flex items-center pt-6 sm:pt-7 px-1">
                          <label className="flex items-center space-x-2.5 text-xs text-neutral-400 cursor-pointer">
                            <input
                              type="checkbox"
                              name="whatsappEnabled"
                              checked={formData.whatsappEnabled}
                              onChange={handleInputChange}
                              className="w-4.5 h-4.5 rounded border-neutral-800 bg-neutral-900 text-amber-500 focus:ring-0 cursor-pointer accent-amber-500"
                            />
                            <span>This number is available on WhatsApp</span>
                          </label>
                        </div>
                      </div>

                      {/* Service Selector & Location */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="quote-service" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                            Required Service *
                          </label>
                          <select
                            id="quote-service"
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white transition-colors cursor-pointer"
                          >
                            {SERVICES_DATA.map(s => (
                              <option key={s.id} value={s.title}>{s.title}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="location" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                            Location in Zimbabwe *
                          </label>
                          <input
                            type="text"
                            id="location"
                            name="location"
                            required
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="e.g. Borrowdale, Harare"
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500 transition-colors"
                          />
                        </div>
                      </div>

                      {/* Dimensions (Optional) */}
                      <div className="space-y-1.5">
                        <label htmlFor="dimensions" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                          Estimated Room/Item Dimensions <span className="text-[10px] text-neutral-500">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          id="dimensions"
                          name="dimensions"
                          value={formData.dimensions}
                          onChange={handleInputChange}
                          placeholder="e.g. 3m length x 2.4m height, or 10-seater size"
                          className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500 transition-colors"
                        />
                      </div>

                      {/* Description */}
                      <div className="space-y-1.5">
                        <label htmlFor="description" className="block text-xs font-mono text-neutral-400 font-semibold uppercase">
                          Project Description / Wood Preference
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          rows={3}
                          value={formData.description}
                          onChange={handleInputChange}
                          placeholder="Describe your design vision, timber preferences (Teak, Mukwa, Pine) or custom details..."
                          className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500 transition-colors resize-none"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-sans font-bold text-sm uppercase tracking-wider rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        <span>Submit Quote Request</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                      <CheckCircle className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-white">Quote Request Submitted!</h3>
                      <p className="font-sans text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong className="text-amber-500">{formData.name}</strong>. We have received your detailed specifications for <strong className="text-amber-500">{formData.service}</strong>.
                      </p>
                    </div>

                    <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl max-w-md mx-auto text-left space-y-3">
                      <div className="flex items-center space-x-2 text-xs font-mono text-neutral-400">
                        <Clock className="w-4 h-4 text-amber-500" />
                        <span>ESTIMATED FOLLOW-UP TIME</span>
                      </div>
                      <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                        One of our master craftsmen will compute an approximate cost estimate and reach out to you via your phone number (<strong className="text-neutral-200">{formData.phone}</strong>) {formData.whatsappEnabled && 'on WhatsApp'} or email within <strong className="text-amber-500">24 hours</strong>. We will arrange a convenient time for a site measurements visit.
                      </p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-amber-500 border border-amber-500/20 text-xs font-mono uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
