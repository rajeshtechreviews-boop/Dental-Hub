import React from 'react';
import { ArrowRight, Star, ShieldCheck, Users } from 'lucide-react';
import { IMAGES } from '../constants';
import { SectionId } from '../types';

interface HeroProps {
  onBookNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <section id={SectionId.HOME} className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="z-10">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-slate-100">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-semibold text-slate-600">Best Dental Clinic 2024</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-tight mb-6">
              Experience the <span className="text-primary relative inline-block">
                Future
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span> of Dental Care
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              We combine advanced technology with compassionate care to give you the smile you deserve. Pain-free, affordable, and tailored to you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onBookNow}
                className="bg-primary hover:bg-sky-600 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-xl shadow-primary/25 flex items-center justify-center gap-2 group"
              >
                Book Your Visit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href={`#${SectionId.SERVICES}`}
                className="bg-white hover:bg-gray-50 text-secondary border border-gray-200 px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center shadow-sm"
              >
                Our Services
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Certified Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">5000+ Happy Patients</span>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src={IMAGES.hero} 
                alt="Happy patient at dentist" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Google Reviews</p>
                    <p className="text-lg font-bold text-secondary">4.9/5 Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
