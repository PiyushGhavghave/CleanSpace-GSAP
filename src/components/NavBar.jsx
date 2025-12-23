import React, { useState, useRef } from 'react';

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isHoveringNavbar, setIsHoveringNavbar] = useState(false);
  
  // Ref to store the timer ID so we can cancel it
  const timeoutRef = useRef(null);

  // --- MENU DATA ---
  const menuData = {
    "Company": [
      { title: "About Us", link: "/assets/image.png" },
      { title: "Leadership", link: "/assets/image.png" },
      { title: "Careers", link: "/assets/image.png" },
      { title: "Contact", link: "/assets/image.png" },
    ],
    "Clean Spaces": [
      { title: "Clean Spaces", link: "/assets/image.png" },
      { title: "Clean Rooms", link: "/assets/image.png" },
      { title: "Cold Rooms", link: "/assets/image.png" },
      { title: "Dry Rooms", link: "/assets/image.png" },
    ],
    "CleanFit": [
      { title: "Our Process", link: "/assets/image.png" },
      { title: "Installation", link: "/assets/image.png" },
      { title: "Compliance", link: "/assets/image.png" },
      { title: "Guarantee", link: "/assets/image.png" },
    ],
    "Industries": [
      { title: "Pharma", link: "/assets/image.png" },
      { title: "Biotech", link: "/assets/image.png" },
      { title: "Healthcare", link: "/assets/image.png" },
      { title: "Industrial", link: "/assets/image.png" },
    ],
    "Resources": [
      { title: "Blog", link: "/assets/image.png" },
      { title: "Case Studies", link: "/assets/image.png" },
      { title: "Whitepapers", link: "/assets/image.png" },
      { title: "News", link: "/assets/image.png" },
    ],
  };

  const navLinks = [
    { label: 'Company', hasDropdown: true },
    { label: 'Clean Spaces', hasDropdown: true },
    { label: 'CleanFit', hasDropdown: false }, // Assuming no dropdown based on image
    { label: 'Industries', hasDropdown: true },
    { label: 'Resources', hasDropdown: true },
  ];

  const currentCards = activeMenu ? menuData[activeMenu] || [] : [];

  // --- MOUSE HANDLERS ---
  const handleMouseEnter = (label) => {
    // 1. Clear any pending close timer (Safety Net)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    // 2. Open the menu (if a label is provided)
    if (label) {
      setActiveMenu(label);
      setIsHoveringNavbar(true);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
      setIsHoveringNavbar(false);
    }, 100);
  };

  return (
    <>
      {/* --- MAIN NAVBAR --- */}
      <nav 
        className="fixed top-6 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-8 max-w-[95%] mx-auto pointer-events-none"
      >
        
        {/* LEFT: LOGO */}
        <div className="pointer-events-auto cursor-pointer flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-text rounded-full flex items-center justify-center text-white shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-brand-text text-2xl font-bold tracking-tight">
              CleanSpace<span className="text-xs align-top relative -top-1 ml-0.5">TM</span>
            </span>
          </div>
        </div>

        {/* CENTER: PILL MENU */}
        <div className="pointer-events-auto hidden md:flex items-center bg-white rounded-full px-1.5 py-1.5 shadow-sm border border-gray-200 relative z-[101]">
          {navLinks.map((item) => (
            <div 
              key={item.label}
              className="relative"
              onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.label)}
              onMouseLeave={handleMouseLeave}
            >
              <button 
                className={`
                  relative px-5 py-3 rounded-full text-brand-text font-bold text-sm flex items-center gap-2 transition-all duration-300
                  ${activeMenu === item.label ? 'bg-gray-100' : 'hover:bg-gray-50'}
                `}
              >
                <div className="relative h-[1.1em] overflow-hidden leading-none flex flex-col items-start group">
                  <span className={`block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeMenu === item.label ? '-translate-y-full' : 'group-hover:-translate-y-full'}`}>
                    <span className="block">{item.label}</span>
                    <span className="block absolute top-full left-0">{item.label}</span>
                  </span>
                </div>

                {item.hasDropdown && (
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${activeMenu === item.label ? 'rotate-180 bg-blue-100 text-brand-blue' : 'bg-gray-100 text-gray-600'}`}>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 1L5 5L9 1" />
                    </svg>
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT: CTA BUTTON */}
        <button className="pointer-events-auto bg-brand-blue text-white pl-6 pr-2 py-2 rounded-full font-bold text-sm shadow-lg hover:bg-blue-700 transition-all flex items-center gap-4 group shrink-0">
          Let's talk
          <div className="w-9 h-9 bg-cyan-400 text-brand-text rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </button>
      </nav>

      {/* --- DROPDOWN CONTAINER --- */}
      <div 
        className={`fixed left-1/2 -translate-x-1/2 top-20 z-50 pt-4
          transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${activeMenu && currentCards.length > 0 ? 'opacity-100 translate-y-0 visible pointer-events-auto' : 'opacity-0 -translate-y-4 invisible pointer-events-none'}
        `}
        onMouseEnter={() => handleMouseEnter(activeMenu)} 
        onMouseLeave={handleMouseLeave}
      >
        <div className="bg-white p-2 rounded-2xl shadow-2xl border border-gray-100">
          <div className="grid grid-cols-4 gap-2 w-[900px]">
            {currentCards.map((card, index) => (
              <div 
                key={`${activeMenu}-${index}`} 
                className="group relative h-48 rounded-xl overflow-hidden cursor-pointer bg-brand-text"
              >
                {/* 1. Background Image (Scales on hover) */}
                <img 
                  src={card.link} // Changed to card.link as per your data
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-50"
                />
                
                {/* 2. Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-text/90 via-transparent to-transparent"></div>

                {/* 3. ARROW CONTAINER (Top Right) */}
                <div className="absolute top-0 right-0 bg-cyan-400 w-10 h-10 flex items-center justify-center rounded-bl-xl z-20 transition-colors group-hover:bg-cyan-300 overflow-hidden">
                            
                   {/* Wrapper */}
                   <div className="relative w-5 h-5">
                            
                     {/* ARROW 1: Default (Exits Top-Right) */}
                     {/* Changed: translate-x-full -> translate-x-[180%] (Moves further away) */}
                     {/* Changed: duration-300 -> duration-500 (Smoother for longer distance) */}
                     {/* Changed: ease -> cubic-bezier(0.19,1,0.22,1) (Snappy) */}
                     <svg 
                        className="absolute inset-0 w-full h-full text-brand-text transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-[180%] group-hover:-translate-y-[180%]"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                     </svg>
                            
                     {/* ARROW 2: Hidden (Enters from Bottom-Left) */}
                     {/* Changed: Start position to -180% to maintain the gap */}
                     <svg 
                        className="absolute inset-0 w-full h-full text-brand-text -translate-x-[180%] translate-y-[180%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                     </svg>
                            
                   </div>
                </div>

                {/* 4. Bottom Text */}
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-white text-lg font-bold tracking-wide">{card.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;