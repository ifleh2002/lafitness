import React from 'react';
import { Button } from './Button';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80" 
          alt="LA Fitness Newark Gym Floor" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy/90 to-brand-navy/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left w-full">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-700">
          <span className="inline-block px-4 py-1 mb-6 bg-brand-orange/20 text-brand-orange border border-brand-orange/50 rounded-full text-sm font-bold uppercase tracking-widest backdrop-blur-sm">
            Newark's Premier Fitness Hub
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            YOUR GOALS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-yellow-500">
              START HERE
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light leading-relaxed max-w-2xl">
            Experience state-of-the-art cardio, indoor pool, basketball courts, and group classes at <span className="font-semibold text-white">237 S Orange Ave</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
            <Button className="h-14 px-8 text-lg" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
              Get Free Guest Pass
            </Button>
            <Button variant="secondary" className="h-14 px-8 text-lg flex items-center justify-center gap-2">
              View Club Schedule <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};