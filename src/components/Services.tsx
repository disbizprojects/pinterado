import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    title: 'Stickerei',
    description: 'Hochwertige Stickveredelung für langlebige und edle Ergebnisse. Ideal für Firmenbekleidung und Caps.',
    image: 'https://images.unsplash.com/photo-1663888673897-f8bc14482f17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwbWFjaGluZSUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzY4MTQyMDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Bis zu 15 Farben', 'Hochwertige Garne', 'Präzise Details']
  },
  {
    title: 'Siebdruck',
    description: 'Klassischer Textildruck mit brillanten Farben. Perfekt für größere Auflagen und intensive Farbdeckung.',
    image: 'https://images.unsplash.com/photo-1601514536965-1f2a2a1fad09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3JlZW4lMjBwcmludGluZyUyMHByb2Nlc3N8ZW58MXx8fHwxNzY4MTQyMDc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Leuchtende Farben', 'Waschbeständig', 'Ab 50 Stück']
  },
  {
    title: 'Digitaldruck',
    description: 'Fotorealistische Drucke ohne Mindestmenge. Ideal für komplexe Motive und Kleinauflagen.',
    image: 'https://images.unsplash.com/photo-1763951156339-8176306db936?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcHJpbnRpbmclMjB0ZXh0aWxlc3xlbnwxfHx8fDE3NjgxNDIwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Keine Mindestmenge', 'Volle Farbpalette', 'Schnelle Umsetzung']
  },
  {
    title: 'Merchandise',
    description: 'Komplettlösungen für Firmenevents, Messen und Promotions. Von der Idee bis zur Lieferung.',
    image: 'https://images.unsplash.com/photo-1767334010488-83cdb8539273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGVkJTIwbWVyY2hhbmRpc2UlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjgxNDIwODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: ['Beratung inklusive', 'Große Produktauswahl', 'Pünktliche Lieferung']
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="leistungen" className="py-20 bg-white mt-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Unsere Leistungen
          </h2>
          <p className="text-xl text-gray-600">
            Professionelle Textilveredelung mit modernster Technik und jahrelanger Erfahrung
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <svg className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}