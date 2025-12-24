import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const RoomTypesSection = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(() => {
    // 1. Title Animation (Fade Up)
    gsap.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        }
      }
    );

    // 2. Cards Animation (Stagger Up)
    gsap.fromTo(cardsRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, { scope: containerRef });

  const rooms = [
    {
      title: "Clean Rooms",
      desc: "Learn more about our clean \n room expertise.",
      image: "/assets/image.png", // Replace with your Clean Room 3D image
      color: "from-[#001A72] to-[#0028a3]" // Subtle gradient
    },
    {
      title: "Cold Rooms",
      desc: "Learn more about our cold \n room expertise.",
      image: "/assets/image.png", // Replace with your Cold Room 3D image
      color: "from-[#001A72] to-[#0028a3]"
    },
    {
      title: "Dry Rooms",
      desc: "Learn more about our dry \n room expertise.",
      image: "/assets/image.png", // Replace with your Dry Room 3D image
      color: "from-[#001A72] to-[#0028a3]"
    }
  ];

  return (
    <div ref={containerRef} className="relative w-full bg-brand-bg py-24 px-6">
      
      {/* 1. HEADLINE */}
      <div ref={titleRef} className="max-w-6xl mx-auto text-center mb-24">
        <h2 className="text-5xl md:text-[5rem] tracking-tight leading-[1.1] text-[#5A6B89]">
          Controlled environments that <br />
          are designed and assembled to <br />
          <span className="text-brand-blue">precise specifications</span>
        </h2>
      </div>

      {/* 2. ROOM CARDS STACK */}
      <div className="max-w-[1000px] mx-auto flex flex-col gap-6">
        {rooms.map((room, index) => (
          <div 
            key={index}
            ref={el => cardsRef.current[index] = el}
            className={`group relative w-full h-[220px] md:h-[300px] rounded-[2rem] overflow-hidden flex items-center justify-between px-8 md:px-16 bg-gradient-to-r ${room.color} shadow-2xl transition-all hover:shadow-3xl cursor-pointer`}
          >
            
            {/* TEXT CONTENT */}
            <div className="relative z-10 flex flex-col items-start gap-6">
              <h3 className="text-white text-4xl md:text-5xl font-medium tracking-tight">
                {room.title}
              </h3>
              <p className="text-blue-100 text-lg md:text-xl font-light whitespace-pre-line leading-relaxed">
                {room.desc}
              </p>
            </div>

            {/* 3D IMAGE (Right Side) */}
            {/* Hover Effect: Scales DOWN (scale-90) */}
            <div className="absolute right-0 bottom-[-50px] md:right-[-50px] w-[50%] md:w-[45%] h-full flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-90">
              <img 
                src={room.image} 
                alt={room.title}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

            {/* ARROW BUTTON (Right Side, Centered vertically or aligned) */}
            {/* Positioned relatively to flex container, pushed right */}
            <div className="relative z-10 hidden md:flex items-center justify-center w-20 h-20 bg-white rounded-2xl overflow-hidden shrink-0 ml-auto mr-12 shadow-lg">
              <div className="relative w-8 h-8">
                 
                 {/* Arrow 1: Default (Exits RIGHT) */}
                 <svg 
                    width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-[175%]"
                 >
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                 </svg>

                 {/* Arrow 2: Enters from LEFT */}
                 <svg 
                    width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#001A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    className="absolute inset-0 -translate-x-[175%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0"
                 >
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                 </svg>

              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default RoomTypesSection;