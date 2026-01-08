import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { Button } from './Button';
import { CLUB_INFO } from '../constants';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Visit Us Today</h2>
            <p className="text-gray-400 mb-8">
              Conveniently located in Newark on South Orange Ave. Stop by for a tour and meet our team.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-dark rounded-lg text-brand-orange">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Location</h4>
                  <p className="text-gray-400">{CLUB_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-dark rounded-lg text-brand-orange">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Phone</h4>
                  <p className="text-gray-400">{CLUB_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-dark rounded-lg text-brand-orange">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Hours</h4>
                  <p className="text-gray-400">Mon-Thu: 5am - 11pm</p>
                  <p className="text-gray-400">Fri: 5am - 10pm</p>
                  <p className="text-gray-400">Sat-Sun: 8am - 8pm</p>
                </div>
              </div>
            </div>

            {/* Exterior Building Shot acting as "Location" visual */}
            <a 
              href={CLUB_INFO.mapLink} 
              target="_blank" 
              rel="noreferrer"
              className="block w-full h-64 bg-gray-800 rounded-xl overflow-hidden relative group transition-all duration-300 transform hover:shadow-2xl hover:scale-[1.02]"
            >
              <img 
                src="https://images.unsplash.com/photo-1577221084712-45b0445d2b00?q=80&w=800&auto=format&fit=crop" 
                alt="LA Fitness Newark Exterior" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-brand-orange text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 transform transition-transform group-hover:scale-110">
                    <MapPin size={16} /> Get Directions
                 </div>
              </div>
            </a>
          </div>

          {/* Guest Pass Form */}
          <div className="bg-brand-dark p-8 rounded-2xl border border-gray-800 shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-brand-orange/10">
            <h3 className="text-2xl font-bold text-white mb-2">Claim Your Free Guest Pass</h3>
            <p className="text-gray-400 mb-6 text-sm">Experience the club for yourself. Fill out the form below to get started.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-1">First Name</label>
                  <input 
                    type="text" 
                    id="firstName"
                    className="w-full bg-brand-gray border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-1">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName"
                    className="w-full bg-brand-gray border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-3.5 text-gray-500" size={18} />
                    <input 
                        type="email" 
                        id="email"
                        className="w-full bg-brand-gray border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                        placeholder="john@example.com"
                    />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                <div className="relative">
                    <Phone className="absolute left-3 top-3.5 text-gray-500" size={18} />
                    <input 
                        type="tel" 
                        id="phone"
                        className="w-full bg-brand-gray border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                        placeholder="(555) 123-4567"
                    />
                </div>
              </div>

              <div className="pt-4">
                <Button fullWidth className="h-12 text-lg">
                  Activate Guest Pass
                </Button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  By clicking "Activate Guest Pass", you agree to our Terms of Use and Privacy Policy. Must be 18 years or older. Local residents only.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};