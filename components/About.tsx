import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const benefits = [
    "Swim, Spin, Lift, and Play under one roof",
    "Located conveniently near University Heights",
    "Access to wide range of Group Fitness classes",
    "Nationwide access available for travelers"
  ];

  return (
    <section className="py-24 bg-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-orange/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-navy/40 rounded-full blur-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop" 
              alt="Weight Training Area" 
              className="relative rounded-2xl shadow-2xl border border-gray-800 w-full object-cover h-[500px]"
            />
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Why Choose <br/>
              <span className="text-brand-orange">LA Fitness Newark?</span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              We are not just a gym; we are a community dedicated to health and wellness. 
              Whether you're a student at University Heights, a busy professional, or a 
              fitness enthusiast, our facility provides everything you need to crush your goals.
            </p>
            
            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-200 text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};