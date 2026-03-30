/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MapPin, Phone, MessageCircle, ArrowRight, Star, Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const phoneNumber = "8826568518";
  const whatsappNumber = "918826568518";
  const mapsLink = "https://maps.app.goo.gl/b3z1cr6oAJ6bKKYa6";

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-primary text-secondary selection:bg-secondary selection:text-primary font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 border-b border-secondary/10 bg-primary/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a href="#home" className="font-serif text-xl sm:text-2xl tracking-wide z-50">AmanMakeovers</a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact Us</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 z-50 text-secondary hover:text-white transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-20 left-0 w-full h-[calc(100vh-5rem)] bg-primary/98 backdrop-blur-xl border-b border-secondary/10 px-6 py-12 flex flex-col gap-4 text-base uppercase tracking-widest text-center shadow-2xl overflow-y-auto"
            >
              <a href="#home" onClick={closeMenu} className="block py-4 hover:text-white transition-colors">Home</a>
              <a href="#about" onClick={closeMenu} className="block py-4 hover:text-white transition-colors">About</a>
              <a href="#services" onClick={closeMenu} className="block py-4 hover:text-white transition-colors">Services</a>
              <a href="#contact" onClick={closeMenu} className="block py-4 hover:text-white transition-colors">Contact Us</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-16 md:pt-48 md:pb-32 px-4 sm:px-6 overflow-hidden min-h-[90vh] md:min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-secondary/30 rounded-full text-[10px] sm:text-xs uppercase tracking-widest mb-6 sm:mb-8">
              <Sparkles className="w-3 h-3" />
              <span>Luxury Beauty Salon</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-4 sm:mb-6">
              Luxury Beauty <br className="hidden sm:block" />
              <span className="italic text-secondary/80">Experience</span>
            </h1>
            <p className="text-base sm:text-lg text-secondary/70 mb-8 sm:mb-10 max-w-md font-light leading-relaxed">
              Elevate your style with premium beauty services in the heart of New Delhi. Discover a space dedicated to your elegance and confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <a 
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary text-primary px-6 sm:px-8 py-4 rounded-none text-xs sm:text-sm uppercase tracking-widest font-medium hover:bg-white transition-colors"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-secondary/30 px-6 sm:px-8 py-4 rounded-none text-xs sm:text-sm uppercase tracking-widest hover:bg-secondary/10 transition-colors"
              >
                Our Services
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[40vh] sm:h-[50vh] md:h-[70vh] w-full mt-6 md:mt-0"
          >
            <div className="absolute inset-0 bg-secondary/5 mix-blend-overlay z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" 
              alt="Luxury Salon Interior" 
              className="w-full h-full object-cover rounded-t-[3rem] md:rounded-t-full md:rounded-full"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 bg-secondary/5">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-secondary/60 mb-3 sm:mb-4 block">About Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 sm:mb-8">The Art of <span className="italic">Refinement</span></h2>
          <p className="text-base sm:text-lg text-secondary/80 font-light leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
            AmanMakeovers is New Delhi's premier destination for sophisticated beauty treatments. Our philosophy centers on enhancing your natural elegance through meticulous attention to detail, premium products, and a commitment to excellence.
          </p>
          <p className="text-base sm:text-lg text-secondary/80 font-light leading-relaxed px-2 sm:px-0">
            Experience a serene and professional environment where your comfort and transformation are our absolute priority.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-24 px-4 sm:px-6 bg-secondary text-primary">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-primary/60 mb-3 sm:mb-4 block">What We Do</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 sm:mb-6">Signature <br className="hidden sm:block"/><span className="italic">Services</span></h2>
              <p className="text-sm sm:text-base text-primary/70 mb-8 sm:mb-10 leading-relaxed">
                Tailored beauty solutions designed to meet your unique needs and preferences. We bring out the best version of you.
              </p>
              <div className="space-y-6 sm:space-y-8">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="mt-1 p-2 sm:p-3 bg-primary text-secondary rounded-full shrink-0">
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl mb-1 sm:mb-2">Bridal & Party Makeup</h3>
                    <p className="text-sm sm:text-base text-primary/70">Flawless, long-lasting makeup applications for your most important days, customized to your features and style.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="mt-1 p-2 sm:p-3 bg-primary text-secondary rounded-full shrink-0">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl mb-1 sm:mb-2">Hair Styling & Care</h3>
                    <p className="text-sm sm:text-base text-primary/70">Expert cuts, coloring, and treatments using premium products to ensure your hair looks healthy and stunning.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 lg:mt-0">
              <img 
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1469&auto=format&fit=crop" 
                alt="Beauty Details" 
                className="w-full h-56 sm:h-72 object-cover rounded-tl-[2rem] rounded-br-[2rem] sm:rounded-tl-[3rem] sm:rounded-br-[3rem]"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1470&auto=format&fit=crop" 
                alt="Makeup Brushes" 
                className="w-full h-56 sm:h-72 object-cover rounded-tr-[2rem] rounded-bl-[2rem] sm:rounded-tr-[3rem] sm:rounded-bl-[3rem] sm:mt-12"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-secondary/10">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-secondary/60 mb-3 sm:mb-4 block">Visit Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 sm:mb-12">Ready for your <span className="italic">transformation?</span></h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
            <a 
              href={`tel:${phoneNumber}`}
              className="group p-6 sm:p-8 border border-secondary/20 hover:border-secondary/50 hover:bg-secondary/5 transition-all flex flex-col items-center justify-center gap-3 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-colors">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm uppercase tracking-widest mb-1 sm:mb-2">Call Us</h3>
                <p className="text-sm sm:text-base text-secondary/70 font-light">{phoneNumber}</p>
              </div>
            </a>

            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 sm:p-8 border border-secondary/20 hover:border-secondary/50 hover:bg-secondary/5 transition-all flex flex-col items-center justify-center gap-3 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-colors">
               <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm uppercase tracking-widest mb-1 sm:mb-2">WhatsApp</h3>
                <p className="text-sm sm:text-base text-secondary/70 font-light">Message Us</p>
              </div>
            </a>

            <a 
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 sm:p-8 border border-secondary/20 hover:border-secondary/50 hover:bg-secondary/5 transition-all flex flex-col items-center justify-center gap-3 sm:gap-4 sm:col-span-2 lg:col-span-1"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-colors">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm uppercase tracking-widest mb-1 sm:mb-2">Location</h3>
                <p className="text-sm sm:text-base text-secondary/70 font-light">New Delhi</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 sm:py-12 px-4 sm:px-6 border-t border-secondary/10 text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
          <a href="#home" className="font-serif text-xl sm:text-2xl tracking-wide">AmanMakeovers</a>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[10px] sm:text-sm text-secondary/60 uppercase tracking-widest">
            <a href="#home" className="hover:text-secondary transition-colors">Home</a>
            <a href="#about" className="hover:text-secondary transition-colors">About</a>
            <a href="#services" className="hover:text-secondary transition-colors">Services</a>
            <a href="#contact" className="hover:text-secondary transition-colors">Contact</a>
          </div>
          <p className="text-[10px] sm:text-xs text-secondary/40 mt-6 sm:mt-8 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} AmanMakeovers. New Delhi.
          </p>
        </div>
      </footer>
    </div>
  );
}
