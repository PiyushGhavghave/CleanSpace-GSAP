import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const ProcessSection = () => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    // Reusing the "Bounce Up + Fade In" animation
    gsap.from(contentRef.current.children, {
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

  return (
    <div ref={containerRef} className="relative w-full py-52 bg-[#Eef2f6] overflow-hidden flex items-center justify-center">
      
      {/* 1. BACKGROUND GRAPHIC (Subtle Outline) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
         {/* Large S/Spiral shape mimicking the logo outline in the background */}
         <svg width="800" height="800" viewBox="0 0 100 100" className="w-[150vw] md:w-[80vw] h-auto stroke-[#001A72] fill-none stroke-[0.5]">
            <path d="M50 50 m -40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0" />
            <path d="M50 50 m -25 0 a 25 25 0 1 1 50 0 a 25 25 0 1 1 -50 0" />
            <path d="M20,50 Q20,20 50,20 T80,50" />
         </svg>
      </div>

      {/* 2. TEXT CONTENT */}
      <div ref={contentRef} className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        
        {/* Headline */}
        <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] text-brand-blue mb-8">
          <span className="text-brand-blue">The </span>
          <span className="text-brand-blue-dark">CleanFit</span> <br />
          <span className="text-brand-blue">Process</span>
        </h2>

        {/* Description */}
        <p className="text-[#5A6B89] text-lg md:text-2xl font-medium leading-relaxed max-w-3xl mb-12">
          CleanFit accelerates the design to installation process and is what enables CleanSpace to offer timeline and budget guarantees.
        </p>

        {/* Button */}
        <div className="pointer-events-auto shadow-xl rounded-full">
          <Button 
            text="Learn more" 
            className="pl-8 pr-2 py-3"
          />
        </div>

      </div>

    </div>
  );
};

export default ProcessSection;