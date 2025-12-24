import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const InsightsSection = () => {
  const containerRef = useRef(null);
  const headerRef = useRef(null);

  useGSAP(() => {
    // 1. Header Animation (Bounce Up + Fade In)
    // Matches previous sections perfectly
    gsap.from(headerRef.current.children, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

  }, { scope: containerRef });

  const insights = [
    {
      image: "/assets/card_image1.png", // Replace with construction site image
      title: "Made in the USA: How CleanSpace Delivers Certainty in a Volatile Market",
      desc: "CleanSpace ensures stability with 100% U.S.-made cleanroom solutions, avoiding tariffs, delays, and risks while delivering certainty and compliance."
    },
    {
      image: "/assets/card_image2.png", // Replace with cleanroom interior image
      title: "Softwall vs. Hardwall",
      desc: "Compare softwall and hardwall cleanrooms, their advantages, limitations, and best use cases to determine the ideal solution for your industry."
    },
    {
      image: "/assets/card_image3.png", // Replace with door/BSL image
      title: "What is a BSL Cleanroom?",
      desc: "Explore Biological Safety Levels (BSLs), key updates, containment measures, and modular cleanroom suitability for BSL-1 to BSL-4 environments."
    }
  ];

  // Helper for the circular arrow buttons with hover scroll effect
  const ArrowBtn = ({ iconRotation = 0 }) => (
    <button className="group relative z-10 w-12 h-12 bg-[#00C2FF] rounded-xl flex items-center justify-center overflow-hidden shrink-0 transition-transform active:scale-95 hover:scale-105">
      
      {/* Container rotates to handle Left vs Right direction */}
      <div className="relative w-6 h-6" style={{ transform: `rotate(${iconRotation}deg)` }}>
         
         {/* Arrow 1: Default (Exits RIGHT) */}
         <svg 
            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-[175%]"
         >
            <path d="M5 12h14M12 5l7 7-7 7"/>
         </svg>

         {/* Arrow 2: Hidden (Enters from LEFT) */}
         <svg 
            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className="absolute inset-0 -translate-x-[175%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0"
         >
            <path d="M5 12h14M12 5l7 7-7 7"/>
         </svg>
      </div>

    </button>
  );

  return (
    <div ref={containerRef} className="relative w-full bg-brand-bg py-24 px-6">
      
      <div className="max-w-[1300px] mx-auto">
        
        {/* --- HEADER ROW --- */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-10">
          
          {/* Title & Desc */}
          <div ref={headerRef} className="max-w-3xl">
            <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] text-brand-blue-dark mb-6">
              CleanSpace <span className="text-brand-blue">Insights</span>
            </h2>
            <p className="text-[#5A6B89] text-lg md:text-2xl font-medium leading-relaxed max-w-3xl">
              Improve the speed and efficiency, provoke dialogue for alignment and consider key decision points as you prepare for your next project.
            </p>
          </div>

          {/* Right: Controls (3 Buttons) */}
          <div className="flex items-center gap-2 pb-2">
             {/* 1. Left Arrow (Rotated 180deg) */}
             <ArrowBtn iconRotation={180} />
             
             {/* 2. Right Arrow */}
             <ArrowBtn iconRotation={0} />

             {/* 3. 'More' Button (Reusable Component) */}
             <div className="pointer-events-auto shadow-xl rounded-full">
                <Button text="More" />
             </div>
          </div>

        </div>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((item, index) => (
            <div 
              key={index}
              className="group/card flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer h-full"
            >
            
              {/* Image Top */}
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                />
              </div>
        
              {/* Content */}
              <div className="flex flex-col flex-grow p-8">
                <h3 className="text-brand-blue-dark text-3xl leading-tight mb-4">
                  {item.title}
                </h3>
                <p className="text-[#5A6B89] text-base leading-relaxed mb-8 flex-grow">
                  {item.desc}
                </p>

                {/* 'Read More' Button (Using Reusable Component) */}
                <div className="mt-auto shadow-md rounded-full">
                   <Button 
                      text="Read more" 
                      className="w-full py-2" // Full width to match design
                   />
                </div>
              </div>
        
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default InsightsSection;