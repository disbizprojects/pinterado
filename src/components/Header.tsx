import { Menu, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/a95ac4399773944c85c9fc7358bee95664950f8f.png';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img src={logo} alt="Printerado" className="h-12 w-auto" />
            </a>
          </div>

          

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+49" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              <span className="text-sm">+49 (0) 123 456789</span>
            </a>
            <button className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all">
              Jetzt gestalten
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#produkte" className="text-gray-700 hover:text-blue-600">
                Produkte
              </a>
              <a href="#leistungen" className="text-gray-700 hover:text-blue-600">
                Leistungen
              </a>
              <a href="#b2b" className="text-gray-700 hover:text-blue-600">
                Firmenlösungen
              </a>
              <a href="#kontakt" className="text-gray-700 hover:text-blue-600">
                Kontakt
              </a>
              <button className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg">
                Jetzt gestalten
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}