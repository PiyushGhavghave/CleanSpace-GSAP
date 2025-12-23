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
  const btnRef = useRef(null);
  
  const [videoReady, setVideoReady] = useState(false);

  const handleVideoLoad = () => {
    setVideoReady(true);
    if(setLoading) setLoading(false);
  };

  useGSAP(() => {
    if (!videoReady) return;

    const v1 = video1Ref.current;
    const v2 = video2Ref.current;

    // --- INITIAL LOAD ANIMATION ---
    // Text slides up
    gsap.fromTo(textRef.current, 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.5 }
    );
    // Button pops in
    gsap.fromTo(btnRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)", delay: 0.8 }
    );
    
    // Play Video 1 immediately
    v1.play();

    // --- SCROLL ANIMATION ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=400%", // 400vh scroll height
        scrub: 1.5,
        pin: true,
      },
    });

    // 1. Fade out Construction Video + Text
    tl.to(v1, { opacity: 0, duration: 1 });
    tl.to(textRef.current, { y: -50, opacity: 0, duration: 0.5 }, "<");
    tl.to(btnRef.current, { opacity: 0, duration: 0.5 }, "<");

    // 2. Fade in Blueprint Video
    tl.to(v2, { opacity: 1, duration: 1 }, "<"); 

    // 3. Scrub Blueprint Video
    tl.fromTo(v2, 
      { currentTime: 0 },
      { currentTime: v2.duration || 3, duration: 4, ease: "none" }
    );

  }, { scope: containerRef, dependencies: [videoReady] });

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-brand-bg overflow-hidden flex flex-col items-center pt-32">
      
      {/* VIDEO CONTAINER */}
      {/* Added 'mix-blend-multiply' to remove the white background from the videos */}
      <div className="absolute top-[15%] w-[90%] max-w-[1400px] aspect-video flex items-center justify-center pointer-events-none mix-blend-multiply">
        
        {/* VIDEO 1: Construction */}
        <video
          ref={video1Ref}
          onLoadedData={handleVideoLoad}
          className="absolute w-full h-full object-contain mix-blend-multiply" 
          src="/assets/housebuild.mp4" 
          muted playsInline preload="auto"
        />

        {/* VIDEO 2: Blueprint */}
        <video
          ref={video2Ref}
          className="absolute w-full h-full object-contain opacity-0 mix-blend-multiply"
          src="/assets/blueprint-reveal.mp4"
          muted playsInline preload="auto"
        />
      </div>

      {/* TEXT CONTENT */}
      <div ref={textRef} className="relative z-20 flex flex-col items-center text-center mt-6 opacity-0">
        <h1 className="text-brand-text text-5xl md:text-[5.5rem] font-bold tracking-tight leading-[1.1]">
          Cleanrooms: From Concept <br />
          to Commercialization.<span className="text-2xl align-top">TM</span>
        </h1>
      </div>

      {/* CTA BUTTON */}
      <div ref={btnRef} className="absolute top-[60%] z-30 opacity-0">
         <button className="bg-brand-blue text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-3">
            The CleanFit guarantee <span className="text-xl">→</span>
         </button>
      </div>

    </div>
  );
};

export default HeroSection;