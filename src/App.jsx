import React from 'react';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import ProductList from './components/ProductList';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#0a0604] text-parfume-100">
      <Hero />
      <WhyUs />
      <ProductList />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
