import React from 'react';
import { ShoppingCart, Coffee, Menu, Search, User } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { CartDrawer } from './CartDrawer';

export const Header = () => {
  const { state } = useCart();
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  console.log('Header render - cart items:', state.itemCount);

  return (
    <>
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-amber-600" />
              <span className="text-2xl font-bold text-gray-900">CaféLux</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Inicio
              </a>
              <a href="#products" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Productos
              </a>
              <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Sobre Nosotros
              </a>
              <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Contacto
              </a>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors">
                <User className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors"
              >
                <ShoppingCart className="h-5 w-5" />
                {state.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {state.itemCount}
                  </span>
                )}
              </button>
              <button className="md:hidden p-2 text-gray-700 hover:text-amber-600 transition-colors">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};