import React from 'react';
import { AMENITIES } from '../constants';

export const Features: React.FC = () => {
  return (
    <section id="amenities" className="py-24 bg-brand-gray relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Premium Amenities</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            More than just a gym. We offer a complete wellness experience designed to help you succeed, relax, and recover.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <div 
                key={amenity.id} 
                className="group bg-brand-dark p-8 rounded-xl border border-gray-800 hover:border-brand-orange transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-orange/10"
              >
                <div className="w-14 h-14 bg-brand-navy rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors duration-300">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{amenity.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};