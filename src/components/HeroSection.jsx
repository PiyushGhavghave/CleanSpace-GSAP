import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from './Button'; // <--- Import the Button Component

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ setLoading }) => {
  const containerRef = useRef(null);
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const textRef = useRef(null);
  const certaintyContentRef = useRef(null);
  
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
        trigger: containerRef.current, // <--- Change to containerRef
        start: "top top",
        end: "bottom bottom", // Matches the height of the container
        scrub: 0, 
      },
    });

    // 0. Fade out Text (Before video scrubs)
    tl.to(textRef.current, { opacity: 0, duration: 0.5 }, 0);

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

    // 3. Certainty Section Animation (Bounce Up + Fade In)
    // We target .children so Title, Paragraph, and Button animate sequentially
    gsap.from(certaintyContentRef.current.children, {
      y: 50,                  // Start 50px lower
      opacity: 0,             // Start invisible
      duration: 1,            // Animation speed
      stagger: 0.2,           // Delay between elements
      ease: "back.out(1.7)",  // The "Bounce" effect (overshoots slightly then settles)
      scrollTrigger: {
        trigger: certaintyContentRef.current,
        start: "top 75%",     // Trigger when section is in view
        toggleActions: "play none none reverse"
      }
    });

  }, { dependencies: [videoReady] });

  return (
    <div className="w-full bg-brand-bg">

      <div ref={containerRef} className="relative w-full h-[200vh]">
        
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center mix-blend-multiply">
          
          {/* BACKGROUND VIDEOS */}
          {/* Changed 'fixed' to 'absolute' because it's inside the sticky wrapper */}
          <div className="absolute inset-0 w-full h-screen z-0 top-28 flex items-center justify-center pointer-events-none">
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
                src="/assets/cleanspace_home_certainty_mobile_v2 (1).mp4"
                muted playsInline preload="auto"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="relative z-10 w-full flex flex-col items-center pt-32">
            <div ref={textRef} className="opacity-0 flex flex-col items-center text-center mt-6">
              <h1 className="text-brand-blue-dark text-5xl md:text-[6.5rem] tracking-tight leading-[1.1] mb-10">
                Cleanrooms: From Concept <br />
                to <span className="text-brand-blue">Commercialization.</span>
            {/* TM Symbol */}
                <span className="text-base align-top text-brand-text relative top-[-4px] -ml-2">TM</span>
              </h1>

          {/* BUTTON COMPONENT */}
              <div className="pointer-events-auto">
                <Button text="The CleanFit guarantee" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 4. CERTAINTY SECTION: Appears naturally after the 300vh scroll ends */}
      <div className="relative w-full py-6 flex flex-col items-center justify-center">
        <div ref={certaintyContentRef} className="flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] mb-8">
            <span className="text-brand-blue-dark">Designed to Deliver</span> <br />
            <span className="text-brand-blue">Certainty</span>
          </h2>
          <p className="text-[#5A6B89] text-lg md:text-2xl font-medium leading-relaxed max-w-3xl mb-12">
            With a tailored CleanFit plan (and its “design to deliver” approach), your clean space is certain be the most reliable and advanced, with the costs certain to come in as planned.
          </p>
          <div className="pointer-events-auto">
            {/* Using the multi-line props for Button */}
            <Button 
              text={`Experience the \n Certainty of CleanFit`} 
              textHeight="h-[2.6em]" 
              className="pl-8 pr-2 py-3"
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default HeroSection;