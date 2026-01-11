import { Clock, Award, Users, TrendingUp, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const benefits = [
  {
    icon: Clock,
    title: 'Schnelle Produktion',
    description: 'Express-Service in 24-48 Stunden verfügbar. Zuverlässige Liefertermine garantiert.'
  },
  {
    icon: Award,
    title: 'Hohe Qualität',
    description: 'Modernste Maschinen und Premium-Materialien für langlebige Ergebnisse.'
  },
  {
    icon: Users,
    title: 'B2B Erfahrung',
    description: 'Über 10 Jahre Erfahrung mit Firmenkunden, Vereinen und Großbestellungen.'
  },
  {
    icon: TrendingUp,
    title: 'Großbestellungen',
    description: 'Attraktive Mengenrabatte ab 50 Stück. Ideal für Teams und Events.'
  },
  {
    icon: Shield,
    title: 'Garantiert waschbeständig',
    description: 'Alle Drucke und Stickereien halten mindestens 50 Waschgänge bei 60°C.'
  },
  {
    icon: Zap,
    title: 'Persönliche Beratung',
    description: 'Unser Team unterstützt Sie von der Gestaltung bis zur Lieferung.'
  }
];

export default function WhyPrinterado() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Warum Printerado?
          </h2>
          <p className="text-xl text-gray-600">
            Ihr zuverlässiger Partner für professionelle Textilveredelung
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-8 lg:p-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-green-100">Jahre Erfahrung</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50.000+</div>
              <div className="text-green-100">Veredelungen pro Jahr</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-green-100">B2B Kunden</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-green-100">Kundenzufriedenheit</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}