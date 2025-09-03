import React from 'react';
import { CartProvider } from '../contexts/CartContext';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ProductsSection } from '../components/ProductsSection';
import { Footer } from '../components/Footer';

const Index = () => {
  console.log('Index page render');
  
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <HeroSection />
        <ProductsSection />
        <Footer />
      </div>
    </CartProvider>
  );
};

export default Index;