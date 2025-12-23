import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ setLoading }) => {
  const containerRef = useRef(null);
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const textRef = useRef(null); // Container for both Title AND Button
  
  const [videoReady, setVideoReady] = useState(false);

  const handleVideoLoad = () => {
    setVideoReady(true);
    if(setLoading) setLoading(false);
  };

  useGSAP(() => {
    if (!videoReady) return;

    const v1 = video1Ref.current;
    const v2 = video2Ref.current;

    // 1. Initial Load: Fade in Title + Button together
    gsap.fromTo(textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );

    // 2. Play Video 1 (House) Automatically
    v1.play();

    // 3. SCROLL LOGIC
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body", // Start based on page scroll
        start: "top top", // START IMMEDIATELY (0px scroll)
        end: "+=300%",    // Length of the animation
        scrub: 0.5,       // Faster reaction time (0.5s instead of 1s)
      },
    });

    // PHASE 1: Immediate Crossfade (Starts at scroll 0)
    // Fade OUT House
    tl.to(v1, { opacity: 0, duration: 1 }, 0); 
    // Fade IN Blueprint
    tl.to(v2, { opacity: 1, duration: 1 }, 0); 

    // PHASE 2: Scrub the Blueprint Video (Happens alongside/after fade)
    tl.fromTo(v2, 
      { currentTime: 0 },
      { currentTime: v2.duration || 3, duration: 5, ease: "none" }, 
      0 // Start scrubbing immediately too, or set to 0.5 to delay slightly
    );

  }, { dependencies: [videoReady] });

  return (
    // Height = 300vh. This gives us "room" to scroll while the video animates.
    <div ref={containerRef} className="relative w-full h-[300vh] bg-brand-bg">
      
      {/* --- BACKGROUND: FIXED VIDEOS --- */}
      <div className="fixed inset-0 w-full h-screen z-0 flex items-center justify-center pointer-events-none mix-blend-multiply">
        <div className="relative w-[90%] max-w-[1400px] aspect-video">
          
          {/* Video 1: Construction */}
          <video
            ref={video1Ref}
            onLoadedData={handleVideoLoad}
            className="absolute w-full h-full object-contain mix-blend-multiply" 
            src="/assets/housebuild.mp4" 
            muted playsInline preload="auto"
          />

          {/* Video 2: Blueprint */}
          <video
            ref={video2Ref}
            className="absolute w-full h-full object-contain opacity-0 mix-blend-multiply"
            src="/assets/blueprint-reveal.mp4"
            muted playsInline preload="auto"
          />
        </div>
      </div>

      {/* --- FOREGROUND: SCROLLABLE CONTENT --- */}
      <div className="relative z-10 w-full flex flex-col items-center pt-32">
        
        {/* GROUPED CONTENT: Headline + Button */}
        {/* This div scrolls up naturally like a normal website */}
        <div ref={textRef} className="opacity-0 flex flex-col items-center text-center mt-6">
          
          <h1 className="text-brand-text text-5xl md:text-[5.5rem] font-bold tracking-tight leading-[1.1] mb-10">
            Cleanrooms: From Concept <br />
            to Commercialization.<span className="text-2xl align-top">TM</span>
          </h1>

          {/* Button is now HERE, directly under text */}
          <button className="pointer-events-auto bg-brand-blue text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-3">
             The CleanFit guarantee <span className="text-xl">→</span>
          </button>

        </div>

      </div>

    </div>
  );
};

export default HeroSection;