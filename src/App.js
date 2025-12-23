import React, { useState } from 'react';
import Navbar from './components/NavBar';
import HeroSection from './components/HeroSection';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    // Apply bg-brand-bg here so the whole page matches
    <div className="bg-brand-bg min-h-screen font-sans">
      
      {/* Loader */}
      <div className={`fixed inset-0 z-[100] bg-brand-bg flex items-center justify-center transition-opacity duration-500 ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
      </div>

      <Navbar />
      <HeroSection setLoading={setIsLoading} />
      
      {/* Spacer */}
      <div className="h-screen bg-brand-bg flex items-center justify-center">
         <p className="text-gray-400">Next section...</p>
      </div>
    </div>
  );
}

export default App;