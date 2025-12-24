import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    // Reusing the "Bounce Up + Fade In" animation exactly as before
    gsap.from(contentRef.current.children, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%", // Triggers when the card comes into view
        toggleActions: "play none none reverse"
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full bg-brand-bg px-6 pt-4 pb-28 flex items-center justify-center">
      
      {/* CARD CONTAINER */}
      <div className="relative w-full max-w-[1300px] h-[500px] md:h-[600px] rounded-[1rem] overflow-hidden shadow-2xl flex items-center justify-center">
        
        {/* 1. BACKGROUND VIDEO */}
        <div className="absolute inset-0 z-0">
          <video 
            className="w-full h-full object-cover"
            src="/assets/cta_video.mp4" 
            autoPlay 
            muted 
            loop 
            playsInline
          />
        </div>

        {/* 2. DARK BLUE OVERLAY */}
        {/* Adds the deep blue tint seen in the image so text pops */}
        <div className="absolute inset-0 z-10 bg-[#0a1a81]/90 mix-blend-multiply"></div>
        
        {/* 3. CONTENT (Centered) */}
        <div ref={contentRef} className="relative z-20 flex flex-col items-center text-center px-6">
          
          {/* Headline Part 1 (White/Grey) */}
          <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] text-[#E2E8F0] mb-2">
            Start with a clean space.
          </h2>

          {/* Headline Part 2 (Cyan/Blue) */}
          <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] text-[#00C2FF] mb-12">
            We tailor it to your purpose.
          </h2>

          {/* Button */}
          <div className="shadow-lg rounded-full">
            <Button 
              text="Let's talk" 
              className="bg-white " // White button variant
              isBGWhite={true}
            />
          </div>

        </div>

      </div>

    </div>
  );
};

export default CTASection;