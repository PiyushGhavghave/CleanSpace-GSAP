import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-5 flex items-center justify-between pointer-events-none">
      {/* Pointer events set to auto only for clickable elements to allow click-through */}
      
      {/* 1. Logo */}
      <div className="flex items-center gap-2 pointer-events-auto cursor-pointer">
        <div className="w-8 h-8 rounded-full border-2 border-clean-text flex items-center justify-center">
             {/* Simple SVG Logo Icon */}
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="3">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
             </svg>
        </div>
        <span className="text-clean-text text-xl font-bold tracking-tight">
          CleanSpace<span className="text-xs align-top relative top-1">TM</span>
        </span>
      </div>

      {/* 2. The "Pill" Menu (Desktop Only) */}
      <div className="hidden md:flex pointer-events-auto bg-white/90 backdrop-blur-md border border-clean-border rounded-full px-2 py-2 shadow-pill items-center gap-1">
        {['Company', 'Clean Spaces', 'CleanFit', 'Industries', 'Resources'].map((item) => (
          <button key={item} className="px-4 py-2 text-clean-text text-sm font-semibold rounded-full hover:bg-gray-100 transition-all flex items-center gap-1">
            {item} <span className="text-[10px] opacity-60">▼</span>
          </button>
        ))}
      </div>

      {/* 3. CTA Button */}
      <button className="pointer-events-auto bg-clean-text text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-900 transition-transform hover:scale-105 flex items-center gap-2">
        Let's talk 
        <div className="w-5 h-5 bg-clean-blue rounded-md flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        </div>
      </button>
    </nav>
  );
};

export default Navbar;