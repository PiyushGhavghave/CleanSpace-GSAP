import React from "react";

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#001A72] text-white pt-24 pb-12 overflow-hidden">
      
      {/* Background Graphic (Subtle 'S' Logo Overlay) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[100%] opacity-10 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="20" className="w-full h-full text-[#0047FF]">
           <path d="M50 50 m -40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between gap-16 md:gap-8">
        
        {/* LEFT COLUMN: Headline */}
        <div className="w-full md:w-[35%]">
          <h2 className="text-5xl md:text-[4rem] leading-[1.1] tracking-tight">
            Designing and <br />
            building tomorrow's <br />
            facilities, <span className="text-[#00C2FF]">today.</span>
          </h2>
        </div>

        {/* RIGHT COLUMN: Links Grid */}
        <div className="w-full md:w-[60%] grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          
          {/* COLUMN 1: General + Social */}
          <div className="flex flex-col gap-10">
            <div>
              <h4 className="text-[#00C2FF] font-bold text-sm tracking-widest uppercase mb-6">General</h4>
              <ul className="flex flex-col gap-4 text-base font-medium">
                <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Home</a></li>
                <li><a href="/" className="hover:text-[#00C2FF] transition-colors">About</a></li>
                <li><a href="/" className="hover:text-[#00C2FF] transition-colors">News</a></li>
                <li><a href="/" className="hover:text-[#00C2FF] transition-colors">CMS Sitemap</a></li>
              </ul>
            </div>
            <div>
               <h4 className="text-[#00C2FF] font-bold text-sm tracking-widest uppercase mb-6">Social</h4>
               <ul className="flex flex-col gap-4 text-base font-medium">
                <li><a href="/" className="hover:text-[#00C2FF] transition-colors">LinkedIn</a></li>
                <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>

          {/* COLUMN 2: Company */}
          <div>
            <h4 className="text-[#00C2FF] font-bold text-sm tracking-widest uppercase mb-6">Company</h4>
            <ul className="flex flex-col gap-4 text-base font-medium">
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">About Us</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Regional Team</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Executive Leadership</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Divisions of CleanSpace</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* COLUMN 3: Solutions */}
          <div>
            <h4 className="text-[#00C2FF] font-bold text-sm tracking-widest uppercase mb-6">Solutions</h4>
            <ul className="flex flex-col gap-4 text-base font-medium">
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Clean Spaces</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Clean Rooms</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Cold Rooms</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Dry Rooms</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">CleanFit</a></li>
            </ul>
          </div>

          {/* COLUMN 4: Industries */}
          <div>
            <h4 className="text-[#00C2FF] font-bold text-sm tracking-widest uppercase mb-6">Industries</h4>
            <ul className="flex flex-col gap-4 text-base font-medium">
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Pharmaceutical & Biotech</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Aerospace</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Animal Health</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Electronics / Semiconductors</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Food & Beverage</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Health & Hospitals</a></li>
              <li><a href="/" className="hover:text-[#00C2FF] transition-colors">Medical Device & Diagnostics</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM ROW: Logo & Copyright */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* CleanSpace Logo */}
        <div className="flex items-center gap-2">
           <span className="text-3xl font-bold tracking-tighter">CleanSpace</span>
           <span className="text-sm align-top relative top-[-8px]">TM</span>
        </div>

        {/* Copyright */}
        <div className="text-sm text-center md:text-right">
          <p>© 2025 CleanSpace Modular LLC. All Rights Reserved. &nbsp; Website by Scaler Marketing.</p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;