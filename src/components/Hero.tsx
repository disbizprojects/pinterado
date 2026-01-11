import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import heroVideo from '../assets/hero vdo.mp4';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: '950px' }}>
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* 25% Black Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.70)' }}></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="w-full">
          <motion.div 
            className="space-y-8 relative z-10 max-w-2xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-white bg-opacity-0 backdrop-blur-sm rounded-full"
              style={{ y: scrollY * 0.1 }}
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span className="text-sm text-black">Professioneller Textildruck seit 2010</span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl lg:text-6xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Textildruck & Stickerei für Firmen & Privatkunden
            </motion.h1>
            
            <motion.p 
              className="text-xl text-white leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Hochwertige Veredelung von T-Shirts, Hoodies, Arbeitskleidung und mehr. 
              Schnelle Produktion, faire Preise und erstklassige Qualität.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group">
                Jetzt gestalten
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-300 rounded-lg hover:border-green-600 hover:text-green-600 transition-all">
                Produkte entdecken
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white border-opacity-30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              style={{ y: scrollY * 0.05 }}
            >
              <div>
                <div className="text-3xl font-bold text-white">10.000+</div>
                <div className="text-sm text-white text-opacity-80 mt-1">Zufriedene Kunden</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">24-48h</div>
                <div className="text-sm text-white text-opacity-80 mt-1">Express-Produktion</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">5 Sterne</div>
                <div className="text-sm text-white text-opacity-80 mt-1">Kundenbewertung</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}