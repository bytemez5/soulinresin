import React from 'react';
import { Search, Sparkles } from 'lucide-react';

export default function Navbar({ onCustomOpen, searchQuery, setSearchQuery, scrollToSection, setIsSliderOpen }) {
  return (
    <nav className="sticky top-0 z-40 bg-[#FDFBF9]/90 backdrop-blur-md border-b border-[#F4EFEA] px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        
        {/* Logo & Brand Name */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#B5828C] to-[#E5C3C8] p-[1.5px] transition-transform group-hover:rotate-12 duration-500">
            <img src="/logo.png" alt="Logo" className="w-full h-full rounded-full object-cover bg-white" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <span className="font-serif text-xl tracking-[0.15em] font-medium text-[#4A3E3D]">
            SoulInResin
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-semibold uppercase tracking-widest text-[#766361] font-sans">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#B5828C] transition-colors">Home</button>
          <button onClick={() => scrollToSection("rakshabandhan-special")} className="hover:text-[#B5828C] text-[#B5828C] flex items-center gap-1">Rakhi Edit ✦</button>
          <button onClick={() => scrollToSection("jewelry-section")} className="hover:text-[#b5828c] transition-colors">Jewellery</button>
          <button onClick={() => scrollToSection("hair-section")} className="hover:text-[#b5828c] transition-colors">Hair</button>
          <button onClick={() => scrollToSection("decor-section")} className="hover:text-[#b5828c] transition-colors">Decor</button>
          <button onClick={() => setIsSliderOpen(true)} className="hover:text-[#B5828C] text-[#A26967] transition-all">Quick Links ☰</button>
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="relative hidden sm:flex items-center bg-[#F5EFEA] rounded-full px-3.5 py-1.5 w-[180px] border border-transparent focus-within:border-[#B5828C] transition-all">
            <Search size={14} className="text-[#A29290] mr-2" />
            <input 
              type="text" 
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-xs w-full text-[#4A3E3D] placeholder:text-[#BFAFAD] font-sans"
            />
          </div>

          {/* 📸 NO ERROR INSTAGRAM ICON (Using Pure SVG instead of Lucide to prevent any crashes) */}
          <a href="https://www.instagram.com/soulinresin._09" target="_blank" rel="noreferrer" className="text-[#766361] hover:text-[#B5828C] transition-colors p-1" title="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          <button 
            onClick={onCustomOpen} 
            className="text-[11px] font-bold font-sans uppercase tracking-widest px-5 py-2.5 bg-[#4A3E3D] text-[#FDFBF9] rounded-full hover:bg-[#B5828C] transition-all shadow-xs"
          >
            Bespoke Order ✦
          </button>
        </div>

      </div>
    </nav>
  );
}