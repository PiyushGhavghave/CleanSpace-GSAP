import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const CollaborationSection = () => {
  const containerRef = useRef(null);
  const card1Ref = useRef(null); // Top Left (Video)
  const card2Ref = useRef(null); // Top Right
  const card3Ref = useRef(null); // Bottom Left
  const card4Ref = useRef(null); // Bottom Right
  const textRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=250%", // Increased scroll distance for smoother feel
        scrub: 1,      
        pin: true,     
      },
    });

    // --- ANIMATION LOGIC ---
    // Start: Cards are huge (80vw) and centered.
    // End: Cards shrink (scale 0.35) and move to corners.
    
    // Card 1: Top Left (Video)
    tl.to(card1Ref.current, { 
      x: "-45vw", 
      y: "-25vh", 
      rotation: -6,
      scale: 0.35,      // <--- KEY CHANGE: Shrinks down to corner size
      duration: 1, 
      ease: "power2.inOut" 
    }, 0);

    // Card 2: Top Right
    tl.to(card2Ref.current, { 
      x: "42vw", 
      y: "-28vh", 
      rotation: 6,
      scale: 0.35, 
      duration: 1, 
      ease: "power2.inOut" 
    }, 0);

    // Card 3: Bottom Left
    tl.to(card3Ref.current, { 
      x: "-38vw", 
      y: "28vh", 
      rotation: -4,
      scale: 0.35, 
      duration: 1, 
      ease: "power2.inOut" 
    }, 0);

    // Card 4: Bottom Right
    tl.to(card4Ref.current, { 
      x: "45vw", 
      y: "25vh", 
      rotation: 4,
      scale: 0.45, 
      duration: 1, 
      ease: "power2.inOut" 
    }, 0);

    // Text Fade In
    tl.fromTo(textRef.current, 
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
      0.3
    );

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-[#Eef2f6] overflow-hidden flex items-center justify-center">
      
      {/* 1. CENTER TEXT CONTENT */}
      <div ref={textRef} className="relative z-0 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-[5rem] font-bold tracking-tight leading-[1.1] mb-8">
          <span className="text-[#001A72]">Designed to Deliver</span> <br />
          <span className="text-[#0047FF]">Collaboration</span>
        </h2>
        <p className="text-[#5A6B89] text-lg md:text-2xl font-medium leading-relaxed max-w-2xl mb-12">
          An easy-to-access and share CleanFit plan removes any distinction between external and internal resources – we’re one team, with one goal, and a clear window into progress.
        </p>
        <div className="pointer-events-auto shadow-xl rounded-full">
          <Button 
            text={`Open, Often \n Communication`} 
            textHeight="h-[2.6em]" 
            className="pl-8 pr-2 py-3"
          />
        </div>
      </div>

      {/* 2. THE CARD STACK */}
      {/* Common CSS: w-[80vw] (Huge Width) + Absolute Center Positioning */}
      
      {/* CARD 1: VIDEO (Top of stack initially) */}
      <div 
        ref={card1Ref} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[80vw] md:w-[80vw] aspect-video rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white"
      >
        <video 
          className="w-full h-full object-cover"
          src="assets/stack_video1.webm" 
          autoPlay muted loop playsInline
        />
      </div>

      {/* CARD 2 */}
      <div 
        ref={card2Ref} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[80vw] md:w-[60vw] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white"
      >
        <img 
          src="assets/stack_image2.png" 
          alt="Construction Site" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* CARD 3 */}
      <div 
        ref={card3Ref} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[80vw] md:w-[60vw] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white"
      >
        <img 
          src="assets/stack_image3.png" 
          alt="Worker Red Shirt" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* CARD 4 */}
      <div 
        ref={card4Ref} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[80vw] md:w-[60vw] aspect-video rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white"
      >
        <img 
          src="assets/stack_image4.png" 
          alt="Worker Yellow Vest" 
          className="w-full h-full object-cover"
        />
      </div>

    </div>
  );
};

export default CollaborationSection;