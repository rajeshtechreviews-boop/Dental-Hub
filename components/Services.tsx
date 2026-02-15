import React from 'react';
import { SERVICES } from '../constants';
import { SectionId } from '../types';
import { Sparkles, Smile, Activity, Sun } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'Sparkles': <Sparkles className="w-6 h-6" />,
  'Drill': <Activity className="w-6 h-6" />, // Fallback icon
  'Smile': <Smile className="w-6 h-6" />,
  'Activity': <Activity className="w-6 h-6" />,
  'Baby': <Smile className="w-6 h-6" />, // Fallback
  'Sun': <Sun className="w-6 h-6" />
};

export const Services: React.FC = () => {
  return (
    <section id={SectionId.SERVICES} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm">Our Treatments</span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mt-2 mb-4">Comprehensive Dental Solutions</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From routine checkups to complex cosmetic procedures, we offer a full range of dental services tailored to your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group bg-slate-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="relative overflow-hidden rounded-xl mb-6 h-48">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-sm text-primary">
                  {iconMap[service.icon] || <Activity className="w-6 h-6" />}
                </div>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {service.description}
              </p>
              <a href={`#${SectionId.CONTACT}`} className="inline-flex items-center text-primary font-medium hover:underline">
                Learn more
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
