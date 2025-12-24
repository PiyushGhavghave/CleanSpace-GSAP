import React from 'react';

const Button = ({ 
  text = "Let's talk", 
  onClick, 
  className = "", 
  textHeight = "h-[1.3em]", // Default to single line height
  isBGWhite = false
}) => {
  return (
    <button 
      onClick={onClick}
      className={`group relative flex items-center justify-between bg-brand-blue-dark rounded-2xl p-1 pl-6 pr-1 overflow-hidden cursor-pointer transition-transform active:scale-95 ${className}`}
    >
      
      {/* 1. BACKGROUND WIPE (Dark Navy -> Brand Blue) */}
      <div className="absolute inset-0 bg-brand-blue translate-x-[-100%] transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0" />

      {/* 2. TEXT SCROLL */}
      {/* Dynamic Height for Multi-line support */}
      <div className={`relative z-10 ${textHeight} overflow-hidden font-bold ${isBGWhite ? "text-brand-text group-hover:text-white" : "text-white"} text-lg leading-tight select-none text-left flex flex-col justify-center`}>
        
        {/* Text 1: Exits UP */}
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[150%] whitespace-pre-line">
          {text}
        </span>
        
        {/* Text 2: Enters from BOTTOM */}
        <span className="block absolute top-0 left-0 translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 whitespace-pre-line">
          {text}
        </span>

      </div>

      {/* 3. ARROW CONTAINER (Cyan Rounded Square) */}
      <div className="relative z-10 w-12 h-12 bg-[#00C2FF] rounded-xl flex items-center justify-center overflow-hidden shrink-0 ml-4">
        
        <div className="relative w-6 h-6">
           {/* Arrow 1: Default (Exits RIGHT with distance) */}
           <svg 
              width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-[175%]"
           >
              <path d="M5 12h14M12 5l7 7-7 7"/>
           </svg>

           {/* Arrow 2: Hidden (Enters from LEFT with distance) */}
           <svg 
              width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className="absolute inset-0 -translate-x-[175%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0"
           >
              <path d="M5 12h14M12 5l7 7-7 7"/>
           </svg>
        </div>

      </div>

    </button>
  );
};

export default Button;