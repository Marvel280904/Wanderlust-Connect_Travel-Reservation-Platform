import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-50 to-pink-50 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✈️</span>
              </div>
              <span className="ml-3 bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent">
                Wanderlust Connect
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Platform reservasi perjalanan terpercaya untuk pengalaman liburan yang tak terlupakan.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-pink-400 flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-gray-800">Navigasi</h3>
            <ul className="space-y-2">
              {['Tentang Kami', 'Karir', 'Blog', 'Press Release'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-gray-800">Layanan</h3>
            <ul className="space-y-2">
              {['Pesawat', 'Kereta', 'Hotel', 'Paket Wisata', 'Travel Insurance'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-gray-800">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start text-gray-600 text-sm">
                <Mail className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-blue-500" />
                <span>support@wanderlust.com</span>
              </li>
              <li className="flex items-start text-gray-600 text-sm">
                <Phone className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-pink-500" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-start text-gray-600 text-sm">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-green-500" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2025 Wanderlust Connect. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">
                Syarat & Ketentuan
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
