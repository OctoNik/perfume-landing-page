import React from 'react';
import { FaFire } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ProductList = () => {
  const products = [
    {
      id: 1,
      name: 'Maher',
      notes: 'Oud, Leather, Black Pepper',
      desc: 'A mysterious and authoritative aura, perfect for formal evenings and commanding presence.',
      price: 'Rp 650.000',
      populer: true,
      image: '/maher.webp' 
    },
    {
      id: 2,
      name: 'Malik',
      notes: 'Amber, Velvet Musk, Vetiver',
      desc: 'The scent of a true king. Rich, opulent amber balanced with smooth musk for daily prestige.',
      price: 'Rp 580.000',
      populer: false,
      image: '/malik.webp' 
    },
    {
      id: 3,
      name: 'Rashid',
      notes: 'Tobacco, Vanilla, Sandalwood',
      desc: 'A classic, sweet, and charismatic blend for the successful gentleman.',
      price: 'Rp 520.000',
      populer: false,
      image: '/rashid.webp' 
    }
  ];

  return (
    <section className="py-24 bg-parfume-50 relative border-b border-parfume-200">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-parfume-300 tracking-[0.2em] uppercase mb-3">
              The Royal Collection
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold font-serif text-parfume-800 leading-tight">
              Choose Your Legacy
            </h3>
          </div>
          <button className="text-parfume-600 font-semibold border-b border-parfume-300 hover:text-parfume-900 transition-colors pb-1 uppercase tracking-wider text-sm">
            View Full Collection
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer rounded-sm overflow-hidden bg-white border border-parfume-200 shadow-xl shadow-parfume-800/5 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
            >
              
              {/* Image Area - Updated to use user's PNGs */}
              <div className="h-80 relative bg-parfume-100 flex items-center justify-center p-6 border-b border-parfume-200 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-20 z-0"></div>
                
                {product.populer && (
                  <div className="absolute top-4 left-4 z-20 bg-parfume-800 text-parfume-200 text-xs font-bold px-4 py-1.5 uppercase tracking-widest border border-parfume-300 shadow-lg">
                    Best Seller
                  </div>
                )}
                
                {/* Menampilkan Foto Produk User */}
                <div className="relative z-10 w-full h-full duration-700 ease-in-out group-hover:scale-105 flex items-center justify-center">
                   {/* We use object-contain so the PNG bottle isn't cropped, assuming they are transparent or neat bottle cuts. */}
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-h-full max-w-full drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Content area */}
              <div className="p-8 flex-1 flex flex-col items-center text-center">
                <h4 className="text-3xl font-bold font-serif text-parfume-800 mb-2 uppercase tracking-wide">{product.name}</h4>
                <p className="text-sm font-medium text-parfume-500 mb-6 tracking-widest uppercase">{product.notes}</p>
                <p className="text-parfume-600/90 mb-8 flex-1 font-light leading-relaxed">
                  {product.desc}
                </p>
                
                <div className="w-full flex-col items-center justify-center mt-auto gap-4">
                  <span className="text-xl font-bold font-serif text-parfume-800 block mb-4">{product.price}</span>
                  <button className="w-full py-4 border border-parfume-800 bg-transparent text-parfume-800 font-bold uppercase tracking-widest text-sm hover:bg-parfume-800 hover:text-parfume-100 transition-colors duration-500">
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
