import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const SocialProof = () => {
  const reviews = [
    {
      id: 1,
      name: 'Tariq A.',
      role: 'Business Executive',
      text: 'Maher is an absolute masterpiece of perfumery. It commands respect the moment you walk into the boardroom. Truly the scent of a leader.',
      rating: 5
    },
    {
      id: 2,
      name: 'Faisal R.',
      role: 'Entrepreneur',
      text: 'I have worn luxury niche fragrances for years, but Malik stands out. The sillage is incredible and I receive compliments wherever I go.',
      rating: 5
    },
    {
      id: 3,
      name: 'Omar K.',
      role: 'Architect',
      text: 'Rashid has a unique mysterious profile that evolves beautifully throughout the day. It is exotic, elegant, and perfectly balanced.',
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-[#1a110d] text-parfume-100 relative border-b border-parfume-800">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
           <div className="w-px h-16 bg-gradient-to-b from-transparent to-parfume-300 mb-6 mx-auto"></div>
          <h2 className="text-sm font-bold text-parfume-300 tracking-[0.2em] uppercase mb-3">
            Voices of Prestige
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight text-white">
            Trusted By Gentlemen.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-gradient-to-br from-[#241812] to-[#1a110d] p-10 rounded-sm border border-parfume-800 hover:border-parfume-300/40 transition-colors duration-500 relative flex flex-col group">
              <FaQuoteLeft className="text-4xl text-parfume-800 absolute top-8 right-8 group-hover:text-parfume-300/20 transition-colors duration-500" />
              <div className="flex gap-1 mb-6 text-parfume-300">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} className="w-4 h-4" />
                ))}
              </div>
              <p className="text-parfume-200/90 text-lg font-light italic mb-10 relative z-10 leading-relaxed flex-1">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 border-t border-parfume-800 pt-6">
                <div className="w-12 h-12 rounded-full border border-parfume-300/50 flex items-center justify-center font-bold font-serif text-xl text-parfume-300 bg-black/40">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold font-serif text-lg tracking-wide">{review.name}</div>
                  <div className="text-xs text-parfume-400/70 tracking-widest uppercase mt-1">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
