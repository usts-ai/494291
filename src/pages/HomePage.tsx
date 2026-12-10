import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ProductShowcase from '../components/ProductShowcase';
import Process from '../components/Process';
import SellCTA from '../components/SellCTA';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Categories />
        <ProductShowcase />
        <Process />
        <SellCTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
