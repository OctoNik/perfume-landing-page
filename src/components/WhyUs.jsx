import React from 'react';
import { FaCrown, FaGem, FaLeaf } from 'react-icons/fa';
import { motion } from 'framer-motion';

const WhyUs = () => {
  const features = [
    {
      icon: <FaCrown className="w-8 h-8 text-parfume-300" />,
      title: 'Noble Heritage',
      desc: 'Authentic Middle Eastern perfumery techniques passed down through generations, reserved for the elite.'
    },
    {
      icon: <FaGem className="w-8 h-8 text-parfume-300" />,
      title: 'Extrait De Parfum',
      desc: 'The highest concentration of pure fragrance oils ensuring maximum longevity that lasts elegantly from dawn till dusk.'
    },
    {
      icon: <FaLeaf className="w-8 h-8 text-parfume-300" />,
      title: 'Rare Ingredients',
      desc: 'Sourced from the finest agarwood (oud), majestic amber, and exotic spices from across the Arabian peninsula.'
    }
  ];

  return (
    <section className="py-28 bg-[#150d0a] text-parfume-100 relative border-b border-parfume-800">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-5"></div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-parfume-300 mb-6"></div>
          <h2 className="text-xs font-bold text-parfume-300 tracking-[0.2em] uppercase mb-4">
            The Oud Al Malek Promise
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 text-white leading-tight">
            More Than A Fragrance. <br/>
            <span className="italic text-parfume-200 font-light">A Mark of Prestige.</span>
          </h3>
          <p className="text-lg text-parfume-100/70 font-light leading-relaxed">
            In a world of mass-produced scents, Oud Al Malek stands as a beacon of true luxury. We cater to gentlemen who refuse mediocrity and demand a signature scent as powerful as their presence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="p-10 bg-gradient-to-b from-[#1a110d] to-[#120a07] rounded-sm border border-parfume-800 hover:border-parfume-300/50 transition-colors duration-500 group flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full border border-parfume-700 bg-black/50 flex items-center justify-center mb-8 group-hover:bg-parfume-900 group-hover:scale-110 transition-all duration-500 shadow-xl">
                {feature.icon}
              </div>
              <h4 className="text-2xl font-bold mb-4 font-serif text-parfume-100 tracking-wide">{feature.title}</h4>
              <p className="text-parfume-100/60 leading-relaxed font-light text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
