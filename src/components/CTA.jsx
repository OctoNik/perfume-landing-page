import React from 'react';

const CTA = () => {
  return (
    <section className="py-32 bg-[#0a0604] relative flex items-center justify-center min-h-[60vh] border-b-2 border-parfume-300/30 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=2680&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-luminosity"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0604] via-[#0a0604]/80 to-transparent"></div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="border border-parfume-300/40 bg-[#120a07]/80 backdrop-blur-md p-10 md:p-20 text-center max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-parfume-300 text-xs tracking-[0.3em] font-bold uppercase mb-4 block">Exclusive Offer</span>
          <h2 className="text-4xl md:text-6xl font-bold font-serif text-white mb-6 leading-tight">
            Claim Your <br/> <i className="text-parfume-200 font-light">Signature Scent</i>
          </h2>
          <p className="text-parfume-100/70 text-lg mb-12 max-w-2xl font-light">
            Indulge in the true essence of Arabian luxury. Enjoy a complimentary discovery set when you purchase any full-sized Extrait de Parfum today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
            <button className="px-12 py-5 bg-gradient-to-r from-parfume-400 to-parfume-300 text-parfume-900 font-bold uppercase tracking-widest text-sm hover:from-parfume-300 hover:to-parfume-200 transition-all duration-300">
              Shop The Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
