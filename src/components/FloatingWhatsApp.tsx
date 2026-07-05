import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 5 seconds to invite user interaction
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = "https://wa.me/263772454545?text=Hi%20MK%20Carpenters!%20I%20visited%20your%20website%20and%20would%20like%20to%20request%20a%20free%20consultation%20and%20quote%20for%20some%20custom%20carpentry.";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-none" id="whatsapp-widget">
      
      {/* Tooltip speech bubble */}
      {showTooltip && (
        <div className="mb-3.5 max-w-xs bg-white text-neutral-900 border border-neutral-200 p-4 rounded-2xl shadow-2xl relative pointer-events-auto animate-fade-in flex items-start space-x-3">
          {/* Arrow indicator */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-b border-r border-neutral-200 rotate-45"></div>

          <div className="flex-1 text-left">
            <h5 className="text-xs font-bold text-neutral-950">Chat with MK Carpenters!</h5>
            <p className="text-[11px] text-neutral-500 mt-1 leading-normal font-light">
              Hi there! 👋 Message us on WhatsApp for instant quote estimations and timber consultations.
            </p>
          </div>

          <button
            onClick={() => setShowTooltip(false)}
            className="text-neutral-400 hover:text-neutral-900 focus:outline-none flex-shrink-0"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating pulsing button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 relative pointer-events-auto group focus:outline-none"
        aria-label="Chat on WhatsApp"
        id="whatsapp-trigger"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping pointer-events-none scale-105 group-hover:animate-none"></span>

        <MessageCircle className="w-7 h-7 fill-white stroke-[1.8] text-emerald-500" />
      </a>

    </div>
  );
}
