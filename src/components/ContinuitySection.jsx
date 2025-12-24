import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const ContinuitySection = () => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    // Reusing the same "Bounce Up + Fade In" animation for consistency
    gsap.from(contentRef.current.children, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%", // Triggers when section is well into view
        toggleActions: "play none none reverse"
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-brand-bg flex items-center justify-center py-24 overflow-hidden">
      
      <div className="w-full max-w-[1400px] px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN: Text Content */}
        <div ref={contentRef} className="flex flex-col items-start text-left z-10">
          
          {/* Headline */}
          <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] mb-8">
            <span className="text-brand-blue-dark">Designed to</span> <br />
            <span className="text-brand-blue-dark">Deliver </span>
            <span className="text-brand-blue">Continuity</span>
          </h2>

          {/* Paragraph */}
          <p className="text-[#5A6B89] text-lg md:text-2xl font-medium leading-relaxed max-w-xl mb-12">
            The same expert team is with you from design through installation, and beyond, and they are financially committed to your schedule and costs. No need to read-in or manage multiple contractors and risk miscommunication.
          </p>

          {/* Button (Multi-line) */}
          <div className="pointer-events-auto shadow-xl rounded-full">
            <Button 
              text={`One Team, No \n Compromises`} 
              textHeight="h-[2.6em]" 
              className="pl-8 pr-2 py-3"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: 3D Ring Video */}
        <div className="relative flex items-center justify-center lg:justify-end mix-blend-multiply">
          <div className="relative w-[120%] lg:w-[140%] translate-x-10 lg:translate-x-0">
             <video
              className="w-full h-full object-cover mix-blend-multiply" 
              src="/assets/cleanfit_loop.webm" 
              autoPlay 
              loop 
              muted 
              playsInline
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContinuitySection;