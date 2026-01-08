import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';
import { PLANS } from '../constants';

export const Membership: React.FC = () => {
  return (
    <section id="membership" className="py-24 bg-brand-dark relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-brand-navy/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Choose Your Plan</h2>
          <p className="text-gray-400">Flexible options designed to fit your lifestyle. $0 Down offers available.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PLANS.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-brand-gray rounded-2xl p-8 border ${plan.recommended ? 'border-brand-orange shadow-2xl shadow-brand-orange/10' : 'border-gray-800'} flex flex-col transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-orange text-white px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/ month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-navy flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-white" />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.recommended ? 'primary' : 'outline'} 
                fullWidth
              >
                Join Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};