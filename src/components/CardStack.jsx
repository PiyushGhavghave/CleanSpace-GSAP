import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const CardStack = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true,
      },
    });

    tl.to(cardsRef.current[0], { x: -350, y: -200, rotation: -10 }, 0);
    tl.to(cardsRef.current[1], { x: 350, y: -200, rotation: 10 }, 0);
    tl.to(cardsRef.current[2], { x: -350, y: 200, rotation: -5 }, 0);
    tl.to(cardsRef.current[3], { x: 350, y: 200, rotation: 5 }, 0);
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="h-screen w-full bg-brand-dark flex flex-col items-center justify-center overflow-hidden">
      <h2 className="text-white text-4xl mb-10 opacity-80">Our Capabilities</h2>
      <div className="relative w-[300px] h-[400px]">
        {["Clean Rooms", "Cold Rooms", "Dry Rooms", "Labs"].map((title, i) => (
          <div key={i} ref={(el) => (cardsRef.current[i] = el)} className="absolute top-0 left-0 w-full h-full bg-brand-blue rounded-2xl border-4 border-white shadow-2xl flex items-center justify-center text-white text-3xl font-bold z-10" style={{ zIndex: 4 - i }}>
            {title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardStack;