import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-amber-50 to-orange-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-sm text-gray-600">Más de 10,000 clientes satisfechos</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              El mejor café
              <span className="text-amber-600 block">del mundo</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Descubre nuestra selección premium de cafés de origen único, 
              tostados artesanalmente para ofrecerte la experiencia perfecta en cada taza.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors flex items-center justify-center space-x-2 group">
                <span>Explorar Productos</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-amber-600 hover:text-amber-600 transition-colors">
                Ver Video
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Variedades</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">15</div>
                <div className="text-sm text-gray-600">Países</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">24h</div>
                <div className="text-sm text-gray-600">Envío Express</div>
              </div>
            </div>
          </div>

          {/* Right content - Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop"
                alt="Café premium"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-amber-200 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-orange-200 rounded-full opacity-20 blur-3xl"></div>
            
            {/* Floating card */}
            <div className="absolute top-8 -left-8 bg-white rounded-xl shadow-lg p-4 max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  ☕
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Tostado Diario</div>
                  <div className="text-sm text-gray-600">Frescura garantizada</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};