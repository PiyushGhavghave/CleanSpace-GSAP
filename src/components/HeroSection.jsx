import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ setLoading }) => {
  const containerRef = useRef(null);
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const textRef = useRef(null);
  
  const [videoReady, setVideoReady] = useState(false);

  const handleVideoLoad = () => {
    setVideoReady(true);
    if(setLoading) setLoading(false);
  };

  useGSAP(() => {
    if (!videoReady) return;

    const v1 = video1Ref.current;
    const v2 = video2Ref.current;

    // 1. Initial Load
    gsap.fromTo(textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );

    v1.play(); // Auto-play construction

    // 2. SCROLL LOGIC
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top", // Start immediately on scroll
        end: "+=300%",
        scrub: 0, // Instant reaction, no lag
      },
    });

    // --- THE FIX: INSTANT CUT ---
    // At the very start of the timeline (position 0):
    // 1. Instantly hide V1 (duration: 0.01 prevents glitches vs duration: 0)
    tl.to(v1, { opacity: 0, duration: 0.01 }, 0);
    
    // 2. Instantly show V2
    tl.to(v2, { opacity: 1, duration: 0.01 }, 0); 

    // --- SCRUBMING ---
    // Start scrubbing V2 immediately after the cut
    tl.fromTo(v2, 
      { currentTime: 0 },
      { currentTime: v2.duration || 3, duration: 1, ease: "none" }, 
      0.01 // Start just after the cut
    );

  }, { dependencies: [videoReady] });

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-brand-bg">
      
      {/* BACKGROUND VIDEOS */}
      <div className="fixed inset-0 w-full h-screen z-0 flex items-center justify-center pointer-events-none mix-blend-multiply">
        <div className="relative w-[90%] max-w-[1400px] aspect-video">
          
          {/* VIDEO 1: Construction (Visible at start) */}
          <video
            ref={video1Ref}
            onLoadedData={handleVideoLoad}
            className="absolute w-full h-full object-contain mix-blend-multiply" 
            src="/assets/housebuild.mp4" 
            muted playsInline preload="auto"
          />

          {/* VIDEO 2: Blueprint (Hidden at start) */}
          <video
            ref={video2Ref}
            className="absolute w-full h-full object-contain opacity-0 mix-blend-multiply"
            src="/assets/blueprint-reveal.mp4"
            muted playsInline preload="auto"
          />
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full flex flex-col items-center pt-32">
        <div ref={textRef} className="opacity-0 flex flex-col items-center text-center mt-6">
          <h1 className="text-brand-text text-5xl md:text-[5.5rem] font-bold tracking-tight leading-[1.1] mb-10">
            Cleanrooms: From Concept <br />
            to Commercialization.<span className="text-2xl align-top">TM</span>
          </h1>

          <button className="pointer-events-auto bg-brand-blue text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-3">
             The CleanFit guarantee <span className="text-xl">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;