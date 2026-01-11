import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const categories = [
  {
    name: 'T-Shirts',
    description: 'Hochwertige Shirts in allen Größen',
    price: 'ab 5,99 €',
    image: 'https://images.unsplash.com/photo-1648483098902-7af8f711498f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHRzaGlydCUyMHByb2R1Y3R8ZW58MXx8fHwxNzY4MTM0ODMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Hoodies',
    description: 'Warme Kapuzenpullover für jede Saison',
    price: 'ab 19,99 €',
    image: 'https://images.unsplash.com/photo-1622567893612-a5345baa5c9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob29kaWUlMjBzd2VhdHNoaXJ0JTIwcHJvZHVjdHxlbnwxfHx8fDE3NjgxNDIwODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Jacken',
    description: 'Funktionale Arbeits- und Freizeitjacken',
    price: 'ab 29,99 €',
    image: 'https://images.unsplash.com/photo-1622408298915-24d322badf9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWNrZXQlMjB3b3Jrd2VhciUyMGNsb3RoaW5nfGVufDF8fHx8MTc2ODE0MjA4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Caps',
    description: 'Stylische Caps mit Stickerei',
    price: 'ab 8,99 €',
    image: 'https://images.unsplash.com/photo-1728925962995-c5a11993564a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNlYmFsbCUyMGNhcCUyMGhhdHxlbnwxfHx8fDE3NjgxNDIwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Taschen',
    description: 'Praktische Taschen für jeden Zweck',
    price: 'ab 3,99 €',
    image: 'https://images.unsplash.com/photo-1721111260492-afe3d9e5bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3RlJTIwYmFnJTIwY2FudmFzfGVufDF8fHx8MTc2ODA2NTAzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'Poloshirts',
    description: 'Elegante Poloshirts für Business',
    price: 'ab 12,99 €',
    image: 'https://images.unsplash.com/photo-1648483098902-7af8f711498f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHRzaGlydCUyMHByb2R1Y3R8ZW58MXx8fHwxNzY4MTM0ODMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export default function ProductCategories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="produkte" className="py-20 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Produktkategorien
          </h2>
          <p className="text-xl text-gray-600">
            Entdecken Sie unsere große Auswahl an Textilien für Druck und Stickerei
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.a
              key={index}
              href="#"
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {category.name}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-gray-600 mb-4">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600">
                    {category.price}
                  </span>
                  <span className="text-sm text-gray-500">
                    + Veredelung
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg hover:shadow-xl transition-all inline-flex items-center gap-2">
            Alle Produkte anzeigen
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}