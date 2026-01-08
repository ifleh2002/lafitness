import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { CLUB_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-black italic tracking-tighter text-white block mb-4">
              LA <span className="text-brand-orange">FITNESS</span>
            </span>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your premier fitness destination in Newark. Join us to experience world-class amenities and a supportive community.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Amenities</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Class Schedule</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Membership</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Terms of Use</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-orange transition-colors text-sm">Guest Pass Rules</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Connect</h4>
             <div className="flex space-x-4 mb-4">
               <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition-colors"><Facebook size={18} /></a>
               <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition-colors"><Instagram size={18} /></a>
               <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition-colors"><Twitter size={18} /></a>
               <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-brand-orange transition-colors"><Linkedin size={18} /></a>
             </div>
             <p className="text-gray-500 text-sm">
                {CLUB_INFO.phone}<br/>
                Newark, NJ
             </p>
          </div>
        </div>
        
        <div className="border-t border-gray-900 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-xs">
                © {new Date().getFullYear()} Fitness International, LLC. All rights reserved. 
            </p>
            <p className="text-gray-600 text-xs mt-2 md:mt-0">
                Designed for LA Fitness Newark.
            </p>
        </div>
      </div>
    </footer>
  );
};