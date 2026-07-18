import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ scrollToSection }) {
  return (
    <section className="relative px-6 py-12 md:py-20 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F5EFEA] rounded-full mb-6 border border-[#EBE3DB]">
            <Sparkles size={12} className="text-[#B5828C]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#766361] font-sans">Handpoured Botanical Atelier</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl font-light text-[#332A29] leading-[1.1] tracking-wide mb-6">
            Every piece is a pour that <span className="italic text-[#B5828C]">never</span> happens twice.
          </h1>
          
          <p className="font-sans text-sm md:text-base text-[#766361] font-light max-w-lg leading-relaxed mb-8">
            Jewellery, custom hair accessories, and lifestyle essentials cast entirely by hand. Capturing nature's fleeting arrangements in pristine resin keepsakes.
          </p>
          
          <button 
            onClick={() => scrollToSection("jewelry-section")} 
            className="font-sans flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest px-7 py-3.5 bg-[#B5828C] text-white rounded-full hover:bg-[#4A3E3D] transition-colors shadow-xs"
          >
            Shop The Collection <ArrowRight size={14} />
          </button>
        </div>

        {/* Right Side: Cozy Overlapping Visual Layout */}
        <div className="w-full lg:w-1/2 flex items-center justify-center relative p-4 h-[350px] sm:h-[420px]">
          <div className="absolute w-[85%] h-[90%] bg-[#F5EFEA] border border-[#EBE3DB] rounded-[24px] rotate-[-3deg] left-4 top-4 overflow-hidden">
            <img src="/hero-bg.jpg" alt="Backdrop" className="w-full h-full object-cover opacity-40" onError={(e) => { e.target.src = '/bg.jpg'; }} />
          </div>
          <div className="absolute w-[85%] h-[90%] bg-white border border-[#EADFCF] rounded-[24px] rotate-[2deg] right-4 bottom-4 overflow-hidden shadow-xl group">
            <img src="/hero.jpg" alt="SoulInResin" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" onError={(e) => { e.target.src = '/allshapenecklace.jpg'; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-6">
              <span className="font-serif text-xl text-white font-light tracking-wide">Handmade With Love</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}