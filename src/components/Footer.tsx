import React from 'react';
import { Coffee, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-amber-500" />
              <span className="text-2xl font-bold">CaféLux</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Ofrecemos los mejores cafés del mundo, tostados artesanalmente 
              para brindarte una experiencia única en cada taza.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-800 rounded-full hover:bg-amber-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-amber-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-amber-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Inicio</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Productos</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categorías</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Café en Grano</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Café Especial</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Bebidas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Accesorios</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Regalos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-amber-500" />
                <span className="text-gray-400">Av. Principal 123, Ciudad</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-500" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-500" />
                <span className="text-gray-400">info@cafelux.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 CaféLux. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};