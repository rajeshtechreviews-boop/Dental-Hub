import React from 'react';
import { DOCTORS, IMAGES } from '../constants';
import { SectionId } from '../types';
import { Award, Clock, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clinic Info */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative">
            <div className="absolute -left-4 -top-4 w-24 h-24 bg-accent/20 rounded-full z-0"></div>
            <img 
              src={IMAGES.about} 
              alt="Dental Clinic Interior" 
              className="relative z-10 rounded-2xl shadow-lg w-full h-[400px] object-cover"
            />
            <div className="absolute -right-4 -bottom-4 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">15+</p>
                <p className="text-sm text-slate-500 font-medium uppercase mt-1">Years Experience</p>
              </div>
            </div>
          </div>
          
          <div>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-6">World-Class Dental Care in Your Neighborhood</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              At Dental Hub, we believe that a healthy smile is the foundation of a happy life. Founded in 2008, our clinic has grown from a small practice to a multi-specialty center equipped with the latest digital dentistry tools.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Our philosophy is simple: Treat every patient like family. We prioritize your comfort and safety above all else, using sterilization protocols that exceed international standards.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                <Award className="w-8 h-8 text-accent mb-2" />
                <h4 className="font-bold text-secondary">Certified</h4>
                <p className="text-xs text-slate-500">Top Specialists</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                <Heart className="w-8 h-8 text-red-500 mb-2" />
                <h4 className="font-bold text-secondary">Compassionate</h4>
                <p className="text-xs text-slate-500">Patient First</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                <Clock className="w-8 h-8 text-primary mb-2" />
                <h4 className="font-bold text-secondary">24/7 Support</h4>
                <p className="text-xs text-slate-500">Emergency Care</p>
              </div>
            </div>
          </div>
        </div>

        {/* Doctors */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-secondary">Meet Our Specialists</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOCTORS.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-w-3 aspect-h-4">
                <img src={doctor.image} alt={doctor.name} className="w-full h-64 object-cover object-top" />
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold text-secondary">{doctor.name}</h4>
                <p className="text-primary text-sm font-medium mb-3">{doctor.role}</p>
                <p className="text-slate-600 text-sm">{doctor.bio}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
