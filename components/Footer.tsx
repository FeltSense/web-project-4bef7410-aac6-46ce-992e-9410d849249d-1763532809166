import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">Atelier Luxe</h3>
          <p className="text-gray-400 mb-4 leading-relaxed">
            Crafting timeless elegance through bespoke fashion and luxury design since 2024.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
          <a href="#about" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">About Us</a>
          <a href="#collections" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Collections</a>
          <a href="#story" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Our Story</a>
          <a href="#careers" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Careers</a>
          <a href="#press" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Press</a>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
          <a href="#bespoke" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Bespoke Tailoring</a>
          <a href="#consultation" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Style Consultation</a>
          <a href="#alterations" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Alterations</a>
          <a href="#private" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Private Appointments</a>
          <a href="#shipping" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">Worldwide Shipping</a>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
          <div className="flex items-start mb-3">
            <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-1 flex-shrink-0" />
            <p className="text-gray-400">
              123 Fashion Avenue<br />
              New York, NY 10001
            </p>
          </div>
          <div className="flex items-center mb-3">
            <Phone className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
            <a href="tel:+12125551234" className="text-gray-400 hover:text-white transition-colors duration-300">
              +1 (212) 555-1234
            </a>
          </div>
          <div className="flex items-center mb-3">
            <Mail className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
            <a href="mailto:info@atelierluxe.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              info@atelierluxe.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center text-gray-500 mb-4 md:mb-0">
            © 2024 Atelier Luxe. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#privacy" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#terms" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#cookies" className="text-gray-500 hover:text-white text-sm transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
