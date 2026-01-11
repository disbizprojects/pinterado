import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import logo from 'figma:asset/a95ac4399773944c85c9fc7358bee95664950f8f.png';

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img src={logo} alt="Printerado" className="h-10 w-auto brightness-0 invert" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Ihr Partner für professionellen Textildruck und Stickerei seit 2010.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Shop</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors">T-Shirts</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Hoodies</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Jacken</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Caps</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Taschen</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Alle Produkte</a></li>
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Service</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Druckarten</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Mengenrabatte</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Designer-Tool</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">B2B Lösungen</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Kontakt</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white">+49 (0) 123 456789</div>
                  <div className="text-sm text-gray-500">Mo-Fr: 9-18 Uhr</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:info@printerado.de" className="text-white hover:text-blue-400 transition-colors">
                    info@printerado.de
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-white">
                  Musterstraße 123<br />
                  12345 Musterstadt<br />
                  Deutschland
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-8 pb-8">
          <div className="max-w-2xl">
            <h3 className="text-white font-bold mb-2">Newsletter abonnieren</h3>
            <p className="text-gray-400 mb-4">Erhalten Sie exklusive Angebote und Neuigkeiten</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all whitespace-nowrap">
                Anmelden
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            © 2026 Printerado. Alle Rechte vorbehalten.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-green-400 transition-colors">Impressum</a>
            <a href="#" className="hover:text-green-400 transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-green-400 transition-colors">AGB</a>
            <a href="#" className="hover:text-green-400 transition-colors">Widerruf</a>
          </div>
        </div>
      </div>
    </footer>
  );
}