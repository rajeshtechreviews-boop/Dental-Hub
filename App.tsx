import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { AppointmentModal } from './components/AppointmentModal';

const App: React.FC = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar onBookNow={() => setIsAppointmentModalOpen(true)} />
      
      <main>
        <Hero onBookNow={() => setIsAppointmentModalOpen(true)} />
        <Services />
        <About />
        {/* Technology section placeholder */}
        <section id="technology" className="py-20 bg-primary text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6">Advanced Technology</h2>
            <p className="text-lg opacity-90 mb-8">We use the latest digital X-rays, 3D imaging, and laser dentistry to ensure precise and pain-free treatments.</p>
            <button 
              onClick={() => setIsAppointmentModalOpen(true)}
              className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
            >
              Experience the Difference
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};

export default App;
