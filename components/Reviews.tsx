import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

export const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Member Success Stories</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="flex">
               {[1, 2, 3, 4, 5].map((s) => (
                 <Star key={s} size={20} className="text-brand-orange fill-brand-orange" />
               ))}
             </div>
             <span className="text-gray-400 text-sm font-medium">4.8/5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="bg-brand-dark p-8 rounded-xl border border-gray-800 relative transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-orange/5"
            >
              <Quote className="absolute top-6 right-6 text-brand-navy w-12 h-12 opacity-50" />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-brand-orange fill-brand-orange" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">"{review.text}"</p>
              <div>
                <p className="font-bold text-white">{review.name}</p>
                {review.role && <p className="text-sm text-brand-orange">{review.role}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};