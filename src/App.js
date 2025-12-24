import React, { useState } from 'react';
import Navbar from './components/NavBar';
import HeroSection from './components/HeroSection';
import ContinuitySection from './components/ContinuitySection';
import CollaborationSection from './components/CollaborationSection';
import RoomTypesSection from './components/RoomTypesSection';
import ProcessSection from './components/ProcessSection';
import InsightsSection from './components/InsightsSection';
import CTASection from './components/CTASection';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-brand-bg min-h-screen font-sans selection:bg-brand-blue selection:text-white">
      
      {/* Navbar is Fixed inside the component, so just place it here */}
      <Navbar />

      {/* Loading Screen */}
      <div className={`fixed inset-0 z-[100] bg-brand-bg flex items-center justify-center transition-opacity duration-500 ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
      </div>

      <HeroSection setLoading={setIsLoading} />

      <ContinuitySection />

      <CollaborationSection />

      <RoomTypesSection />

      <ProcessSection />

      <InsightsSection />

      <CTASection />
      
      {/* Next Section Placeholder */}
      <div className="h-screen bg-brand-bg flex items-center justify-center relative z-10">
         <p className="text-brand-text opacity-50">Next section starts here...</p>
      </div>

    </div>
  );
}

export default App;