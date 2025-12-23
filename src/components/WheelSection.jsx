import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const WheelSection = () => {
  const containerRef = useRef(null);
  const wheelRef = useRef(null);

  useGSAP(() => {
    gsap.to(wheelRef.current, {
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full min-h-[150vh] bg-gray-50 flex items-center justify-center overflow-hidden py-24">
      <div className="flex flex-col items-center z-10">
        <h2 className="text-5xl font-bold text-brand-blue mb-20 text-center">Designed to Deliver <br /> Continuity</h2>
        <div className="relative w-[500px] h-[500px] flex items-center justify-center">
          <div ref={wheelRef} className="absolute w-full h-full border-[60px] border-blue-100 rounded-full border-t-brand-blue border-r-brand-blue box-border"></div>
          <div className="absolute w-[280px] h-[280px] bg-white rounded-full shadow-xl flex items-center justify-center z-10">
             <span className="text-2xl font-bold text-gray-700">One Team</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WheelSection;