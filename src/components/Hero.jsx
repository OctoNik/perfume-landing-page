import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center text-parfume-50 overflow-hidden bg-parfume-900 border-b-2 border-parfume-300/30">
      
      {/* Background Video Cinematic */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 mix-blend-luminosity opacity-70"
      >
        <source src="/landingpage_video.webm" type="video/webm" />
        {/* Fallback image if video fails to load */}
        <div className="absolute inset-0 bg-parfume-900 bg-[url('https://images.unsplash.com/photo-1595425964071-7eb92b450ed0?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center"></div>
      </video>

      {/* Luxury Gradient Overlay - Reduced for better video visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-parfume-900 via-parfume-900/30 to-transparent z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-parfume-900 via-parfume-900/20 to-transparent z-10"></div>
      
      {/* Subtle Gold Dust Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 z-10 mix-blend-color-dodge"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-20 flex flex-col items-center justify-center text-center h-full pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-8 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-sm border border-parfume-300 text-xs font-semibold text-parfume-200 tracking-[0.3em] uppercase bg-black/30 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-parfume-300"></span>
            Oud Al Malek Core Collection
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold font-serif leading-[1.1] text-white drop-shadow-2xl">
            The Essence <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-parfume-200 via-parfume-300 to-parfume-400">Of Royalty</span>
          </h1>
          
          <p className="text-lg text-parfume-100 lg:text-xl leading-relaxed font-light shadow-black drop-shadow-lg bg-black/10 backdrop-blur-sm p-4 rounded-lg">
            Crafted for the modern king. A majestic blend of rare Arabian ingredients, designed not merely to scent, but to make a profound statement of power and elegance.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
