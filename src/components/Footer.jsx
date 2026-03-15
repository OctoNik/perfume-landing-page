import React from 'react';
import { FaInstagram, FaFacebookF, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#050302] text-parfume-200 py-20 border-t border-[#1a110d]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="font-serif text-3xl font-bold text-parfume-300 mb-6 tracking-widest uppercase">
              Oud Al Malek
            </h2>
            <p className="text-parfume-100/60 text-sm leading-relaxed mb-8 max-w-sm font-light">
              Purveyors of ultra-luxury Arabian perfumery. Crafted with the rarest ingredients for the discerning gentleman who commands respect and leaves an unforgettable legacy.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-parfume-800 flex items-center justify-center text-parfume-400 hover:text-parfume-200 hover:border-parfume-400 transition-colors"><FaInstagram size={14} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-parfume-800 flex items-center justify-center text-parfume-400 hover:text-parfume-200 hover:border-parfume-400 transition-colors"><FaFacebookF size={14} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-parfume-800 flex items-center justify-center text-parfume-400 hover:text-parfume-200 hover:border-parfume-400 transition-colors"><FaEnvelope size={14} /></a>
            </div>
          </div>
          
          <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-white text-xs font-bold mb-6 uppercase tracking-[0.2em]">Boutique</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">The Royal Collection</a></li>
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Signature Oud</a></li>
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Our Maison</a></li>
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Journal</a></li>
              </ul>
          </div>
          
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-white text-xs font-bold mb-6 uppercase tracking-[0.2em]">Client Care</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Concierge</a></li>
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Shipping & Delivery</a></li>
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Returns Protocol</a></li>
                <li><a href="#" className="hover:text-parfume-300 transition-colors text-sm font-light text-parfume-200/80">Terms of Service</a></li>
              </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-parfume-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-parfume-500/50 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Oud Al Malek. All rights reserved.</p>
          <p>Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
