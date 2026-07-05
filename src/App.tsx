/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-200 selection:bg-amber-500 selection:text-neutral-950 overflow-x-hidden">
      {/* Sticky Top Header */}
      <Header />

      <main>
        {/* Core Sections */}
        <Hero />
        <AboutUs />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Interactive Floater Widget */}
      <FloatingWhatsApp />
    </div>
  );
}

