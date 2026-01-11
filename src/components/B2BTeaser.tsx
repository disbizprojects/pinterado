import { Building2, Briefcase, Users2, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const b2bSolutions = [
  {
    icon: Building2,
    title: 'Firmenlösungen',
    description: 'Corporate Identity durch einheitliche Arbeitskleidung und Merchandise'
  },
  {
    icon: Briefcase,
    title: 'Arbeitskleidung',
    description: 'Professionelle Berufsbekleidung mit Ihrem Logo veredelt'
  },
  {
    icon: Users2,
    title: 'Vereinsbekleidung',
    description: 'Einheitlicher Auftritt für Sportvereine und Organisationen'
  }
];

export default function B2BTeaser() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="b2b" className="py-20 bg-gray-900 text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-green-600/20 rounded-full mb-6">
              <span className="text-sm text-green-300">Speziell für Geschäftskunden</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Professionelle B2B Lösungen
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Seit über 10 Jahren vertrauen uns Unternehmen, Vereine und Organisationen. 
              Wir bieten maßgeschneiderte Lösungen für Ihre Anforderungen.
            </p>

            {/* Solutions */}
            <div className="space-y-6 mb-8">
              {b2bSolutions.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{solution.title}</h3>
                      <p className="text-gray-400">{solution.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-300">Mengenrabatte</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-300">Rechnungskauf</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-300">Persönlicher Ansprechpartner</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-300">Express-Service</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all inline-flex items-center justify-center gap-2 font-medium">
                Angebot anfragen
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all">
                Beratung vereinbaren
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1587374982348-e241c6ea695f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya3dlYXIlMjB1bmlmb3Jtc3xlbnwxfHx8fDE3NjgxNDIwODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team wearing branded workwear"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white text-gray-900 rounded-xl shadow-2xl p-6">
              <div className="text-3xl font-bold text-green-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Zufriedene B2B Kunden</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}