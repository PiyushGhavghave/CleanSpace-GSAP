import React, { useState } from 'react';

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const menuItems = [
    { label: 'Company', hasDropdown: true },
    { label: 'Clean Spaces', hasDropdown: true },
    { label: 'CleanFit', hasDropdown: false }, // Assuming no dropdown based on image
    { label: 'Industries', hasDropdown: true },
    { label: 'Resources', hasDropdown: true },
  ];

  return (
    <>
      {/* 1. MAIN NAVBAR (Fixed & Floating) */}
      <nav 
        className="fixed top-6 left-0 right-0 z-[100] flex items-center justify-between px-8 md:px-12 max-w-[1920px] mx-auto pointer-events-none"
        onMouseLeave={() => setActiveMenu(null)} // Close dropdown when leaving nav area
      >
        
        {/* --- LEFT: LOGO --- */}
        <div className="pointer-events-auto cursor-pointer flex items-center gap-2">
          {/* Logo Icon */}
          <div className="w-10 h-10 bg-brand-text rounded-full flex items-center justify-center text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="white" strokeWidth="2"/>
              <path d="M8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12Z" fill="white"/>
            </svg>
          </div>
          {/* Logo Text */}
          <div className="flex flex-col leading-none">
            <span className="text-brand-text text-2xl font-bold tracking-tight">
              CleanSpace<span className="text-sm align-top relative -top-1">TM</span>
            </span>
          </div>
        </div>

        {/* --- CENTER: PILL MENU --- */}
        <div className="pointer-events-auto hidden md:flex items-center bg-white rounded-full px-1 py-1 shadow-sm border border-gray-100">
          {menuItems.map((item) => (
            <div 
              key={item.label}
              className="relative"
              onMouseEnter={() => item.hasDropdown && setActiveMenu(item.label)}
            >
              <button 
                className={`
                  relative px-5 py-3 rounded-full text-brand-text font-bold text-sm flex items-center gap-2 transition-colors duration-300
                  ${activeMenu === item.label ? 'bg-gray-100' : 'hover:bg-gray-50'}
                `}
              >
                {/* ROLLING TEXT ANIMATION CONTAINER */}
                <div className="relative h-[1.2em] overflow-hidden leading-none flex flex-col items-start group">
                  {/* The sliding wrapper */}
                  <span className={`block transition-transform duration-300 ease-in-out ${activeMenu === item.label ? '-translate-y-full' : 'group-hover:-translate-y-full'}`}>
                    {/* Top Text (Default) */}
                    <span className="block">{item.label}</span>
                    {/* Bottom Text (On Hover) */}
                    <span className="block absolute top-full left-0">{item.label}</span>
                  </span>
                </div>

                {/* ANIMATED ARROW ICON */}
                {item.hasDropdown && (
                  <div className={`w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center transition-transform duration-300 ${activeMenu === item.label ? 'rotate-180 bg-blue-100' : ''}`}>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 1L5 5L9 1" />
                    </svg>
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* --- RIGHT: CTA BUTTON --- */}
        <button className="pointer-events-auto bg-brand-blue text-white pl-6 pr-2 py-2 rounded-full font-bold text-sm shadow-lg hover:bg-blue-700 transition-colors flex items-center gap-4 group">
          Let's talk
          {/* Arrow Circle */}
          <div className="w-8 h-8 bg-cyan-400 text-brand-text rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </button>
      </nav>

      {/* 2. MEGA MENU DROPDOWN (Conditional Render) */}
      <div 
        className={`fixed top-24 left-0 right-0 mx-auto max-w-[90%] bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 transition-all duration-300 z-50 origin-top
          ${activeMenu ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'}
        `}
        onMouseEnter={() => {/* Keep open if user moves mouse to dropdown */}}
        onMouseLeave={() => setActiveMenu(null)}
      >
        {/* Dropdown Content - Placeholder for now based on image_cc5a27 */}
        <div className="grid grid-cols-4 gap-8">
          <div className="col-span-1 border-r border-gray-100">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Explore {activeMenu}</h3>
             <ul className="space-y-3">
               {['Overview', 'Our Process', 'Case Studies', 'Team'].map(link => (
                 <li key={link} className="text-brand-text font-bold text-lg hover:text-brand-blue cursor-pointer">{link}</li>
               ))}
             </ul>
          </div>
          {/* Right side content (Images/Details) */}
          <div className="col-span-3 flex items-center justify-center bg-gray-50 rounded-xl h-48">
            <p className="text-gray-400">Content for {activeMenu}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;