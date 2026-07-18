import React, { useState, useEffect } from 'react';
import { Search, MessageCircle, ArrowRight, Sparkles, X, Heart, Star, ShieldCheck, Sun } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore'; 
import { db } from './firebase'; 

import JewelrySection from './components/JewelrySection';
import HairSection from './components/HairSection';
import DecorSection from './components/DecorSection';

const WHATSAPP_NUMBER = "917977413653";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [activeSliderTab, setActiveSliderTab] = useState("Trending");
  const [topPhoto, setTopPhoto] = useState(2);
  const [loading, setLoading] = useState(true);

  const [products, setProducts] = useState({
    rakhi: [],
    jewelry: [],
    hair: [],
    decor: []
  });

  useEffect(() => {
    async function fetchAllProducts() {
      try {
        const fetchedProducts = { rakhi: [], jewelry: [], hair: [], decor: [] };

        const rakhiSnap = await getDocs(collection(db, "rakhi"));
        rakhiSnap.forEach(doc => fetchedProducts.rakhi.push({ id: doc.id, ...doc.data() }));

        const jewelrySnap = await getDocs(collection(db, "jewelry"));
        jewelrySnap.forEach(doc => fetchedProducts.jewelry.push({ id: doc.id, ...doc.data() }));

        const hairSnap = await getDocs(collection(db, "hair"));
        hairSnap.forEach(doc => fetchedProducts.hair.push({ id: doc.id, ...doc.data() }));

        const decorSnap = await getDocs(collection(db, "decor"));
        doc => fetchedProducts.decor.push({ id: doc.id, ...doc.data() });
        const decorSnapActual = await getDocs(collection(db, "decor"));
        decorSnapActual.forEach(doc => fetchedProducts.decor.push({ id: doc.id, ...doc.data() }));

        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Firebase Error:", error);
      } finally {
        setLoading(false); 
      }
    }
    fetchAllProducts();
  }, []);

  const handleOrder = (productName, price) => {
    const message = `Hello SoulInResin! ✨ I want to order/inquire about:\n🔮 Product: ${productName}\n💰 Price: ${price}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const triggerBespokeWhatsApp = () => {
    const message = `Hello SoulInResin! ✨ I'd love to discuss a bespoke custom preservation piece. Please guide me!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filterBySearch = (items) => items.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const getSliderItems = () => {
    const all = [...products.rakhi, ...products.jewelry, ...products.hair, ...products.decor];
    return all.filter(item => item.type === activeSliderTab);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBF9]">
        <div className="text-center font-serif text-xl tracking-widest text-[#B5828C] animate-pulse">
          🔮 Crafting SoulInResin Atelier...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#4A3E3D] font-sans antialiased selection:bg-[#b5828c] selection:text-white overflow-x-hidden">
      
      {/* 1. TOP BAR */}
      <div className="bg-[#b5828c] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-center py-2.5 px-4 whitespace-nowrap overflow-x-auto">
        ✨ THE RAKSHABANDHAN EDIT IS LIVE • HAND-CRAFTING BONDS FOR ETERNITY ✨
      </div>

      {/* 2. RESPONSIVE NAVBAR */}
      <nav className="sticky top-0 z-40 bg-[#FDFBF9]/90 backdrop-blur-md border-b border-[#F4EFEA] px-4 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Top Row: Logo & Right Elements on Desktop */}
          <div className="flex items-center justify-between w-full sm:w-auto">
            <div onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 cursor-pointer group">
              <img src="/logo.jpg" alt="SoulInResin" className="w-8 h-8 rounded-full object-cover border border-[#EADFCF]" onError={(e) => { e.target.src = 'https://placeholder.co/100x100/b5828c/white?text=SR'; }} />
              <span className="font-serif text-lg sm:text-xl tracking-[0.15em] font-medium text-[#4A3E3D]">SoulInResin</span>
            </div>
          </div>

          {/* Middle Row: Mobile Horizontal Scroll Menu */}
          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-[#766361] overflow-x-auto py-1 whitespace-nowrap border-t border-b border-[#F5EFEA] sm:border-none my-1 sm:my-0 scrollbar-none">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#B5828C] transition-colors">Home</button>
            <button onClick={() => scrollToSection('rakhi-sec')} className="hover:text-[#B5828C] transition-colors">Rakhi Edit ✦</button>
            <button onClick={() => scrollToSection('jewelry-section')} className="hover:text-[#B5828C] transition-colors">Jewellery</button>
            <button onClick={() => scrollToSection('hair-section')} className="hover:text-[#B5828C] transition-colors">Hair</button>
            <button onClick={() => scrollToSection('decor-section')} className="hover:text-[#B5828C] transition-colors">Decor</button>
            <button onClick={() => setIsSliderOpen(true)} className="text-[#A26967] hover:opacity-80 flex items-center gap-1">Quick Links ☰</button>
          </div>

          {/* Bottom Row / Right Side: Search and Order Button */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex items-center bg-[#F5EFEA] rounded-full px-3 py-1.5 flex-grow sm:flex-grow-0 sm:w-[180px] border border-transparent focus-within:border-[#B5828C] transition-all">
              <Search size={13} className="text-[#A29290] mr-2 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-xs w-full text-[#4A3E3D] placeholder:text-[#BFAFAD]"
              />
            </div>
            <button onClick={triggerBespokeWhatsApp} className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest px-4 py-2 bg-[#B5828C] text-[#FDFBF9] rounded-full hover:bg-[#9c6a73] transition-all shadow-xs whitespace-nowrap text-center">
              Bespoke Order ✦
            </button>
          </div>

        </div>
      </nav>

      {/* 3. HERO SECTION */}
      {!searchQuery && (
        <section className="px-4 py-6 sm:py-12 max-w-7xl mx-auto overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
            <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F5EFEA] rounded-full mb-4 border border-[#EBE3DB]">
                <Sparkles size={12} className="text-[#B5828C]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#766361]">Handpoured Botanical Atelier</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-light text-[#332A29] leading-[1.1] tracking-wide mb-4">
                Every piece is a pour that <span className="italic text-[#B5828C]">never</span> happens twice.
              </h1>
              <p className="text-sm text-[#766361] font-light max-w-lg mb-6 leading-relaxed">
                Jewellery, custom hair accessories, and lifestyle essentials cast entirely by hand. Capturing nature's fleeting arrangements in pristine resin keepsakes.
              </p>
              <button onClick={() => scrollToSection('jewelry-section')} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-6 py-3.5 bg-[#B5828C] text-white rounded-full hover:bg-[#9c6a73] transition-all">
                Shop The Collection <ArrowRight size={14} />
              </button>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center relative p-2 aspect-[4/3] sm:aspect-square lg:h-[420px]">
              <div onClick={() => setTopPhoto(1)} className={`absolute w-[85%] h-[90%] bg-[#F5EFEA] border border-[#EBE3DB] rounded-[24px] rotate-[-3deg] left-4 top-4 overflow-hidden shadow-md cursor-pointer transition-all duration-300 ${topPhoto === 1 ? 'z-20 scale-102 border-[#B5828C]' : 'z-10 opacity-70'}`}>
                <img src="/hero-bg.png" alt="Aesthetic Backdrop" className="w-full h-full object-cover" onError={(e) => { e.target.src = '/hero-bg.jpg'; }} />
              </div>
              <div onClick={() => setTopPhoto(2)} className={`absolute w-[85%] h-[90%] bg-white border border-[#EADFCF] rounded-[24px] rotate-[2deg] right-4 bottom-4 overflow-hidden shadow-lg cursor-pointer transition-all duration-300 ${topPhoto === 2 ? 'z-20 scale-102 border-[#B5828C]' : 'z-10 opacity-70'}`}>
                <img src="/allshapenecklace.jpg" alt="SoulInResin" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end p-4">
                  <span className="font-serif text-sm sm:text-xl text-white font-light tracking-wide">Handmade With Love</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. ABOUT SECTION */}
      {!searchQuery && (
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <div className="bg-[#FBF9F6] border border-[#F2ECE4] p-4 rounded-2xl flex flex-col gap-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-[#EBE3DB] text-[#B5828C]"><Heart size={16} /></div>
              <h3 className="font-serif text-sm font-medium text-[#332A29]">100% Handcrafted</h3>
              <p className="text-[11px] text-[#766361] leading-relaxed">Every item is individually curated and poured with extreme botanical care.</p>
            </div>
            <div className="bg-[#FBF9F6] border border-[#F2ECE4] p-4 rounded-2xl flex flex-col gap-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-[#EBE3DB] text-[#B5828C]"><Star size={16} /></div>
              <h3 className="font-serif text-sm font-medium text-[#332A29]">Premium Quality</h3>
              <p className="text-[11px] text-[#766361] leading-relaxed">We use museum-grade, non-yellowing crystal resin for lasting timeless shine.</p>
            </div>
            <div className="bg-[#FBF9F6] border border-[#F2ECE4] p-4 rounded-2xl flex flex-col gap-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-[#EBE3DB] text-[#B5828C]"><ShieldCheck size={16} /></div>
              <h3 className="font-serif text-sm font-medium text-[#332A29]">Safe Preservation</h3>
              <p className="text-[11px] text-[#766361] leading-relaxed">Perfect protection blueprint for capturing marriage flowers and memories.</p>
            </div>
            <div className="bg-[#FBF9F6] border border-[#F2ECE4] p-4 rounded-2xl flex flex-col gap-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-[#EBE3DB] text-[#B5828C]"><Sun size={16} /></div>
              <h3 className="font-serif text-sm font-medium text-[#332A29]">Unique Swirls</h3>
              <p className="text-[11px] text-[#766361] leading-relaxed">No two items can ever look identical—own a truly personalized product.</p>
            </div>
          </div>
        </section>
      )}

      {/* 5. AESTHETIC BANNER (MODERN & RESPONSIVE) */}
      {!searchQuery && (
        <section className="max-w-7xl mx-auto px-4 py-4">
          <div className="relative rounded-[28px] overflow-hidden bg-[#4E2E35] min-h-[180px] sm:min-h-[220px] flex flex-col justify-center p-6 sm:p-12 shadow-md">
            <div className="absolute inset-0 z-0 opacity-40 sm:opacity-60">
              <img src="/rakhi-theme.jpg" alt="Festival Banner" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#4E2E35] via-[#4E2E35]/80 to-transparent z-10" />
            
            <div className="relative z-20 max-w-md text-left flex flex-col items-start">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#DDA15E] text-[#4E2E35] text-[9px] font-bold uppercase tracking-widest rounded-full mb-3 animate-pulse">
                <Sparkles size={10} fill="currentColor" /> New Arrivals ✦ Live The Joy
              </div>
              <h3 className="font-serif text-xl sm:text-3xl font-light text-white tracking-wide leading-tight mb-2">
                Celebrate the Joy of Protection, <br />
                <span className="italic text-[#DDA15E]">Poured into Festive Eternity! ✨</span>
              </h3>
              <p className="text-[10px] tracking-[0.15em] uppercase font-semibold text-[#E7C5CB]">
                ➔ Handcrafted Rakhis • Sweets & Emotion Locked in Resin 📌
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 6. MAIN SECTIONS CORNER */}
      <main className="pb-12 max-w-7xl mx-auto px-4 mt-6">
        
        {/* RAKHI SECTION */}
        {filterBySearch(products.rakhi).length > 0 && (
          <div id="rakhi-sec" className="w-full bg-[#4E2E35] text-[#FDFBF9] rounded-[28px] my-6 p-4 sm:p-6 overflow-hidden shadow-sm">
            <div className="flex justify-between items-center border-b border-[#6E4950] pb-3 mb-4">
              <h2 className="font-serif text-xl sm:text-2xl font-light tracking-wide">The Rakshabandhan Edit</h2>
              <span className="bg-[#5D3A41] border border-[#7A535A] px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-bold text-[#DDA15E]">FLAT ₹150</span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {filterBySearch(products.rakhi).map((p, i) => (
                <div key={i} className="bg-[#5E3A41] rounded-2xl p-3 flex flex-col justify-between shadow-xs border border-[#6E4950]/30">
                  <div className="aspect-square w-full rounded-xl overflow-hidden relative mb-2 bg-[#4E2E35]">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-103" />
                  </div>
                  <div className="flex flex-col flex-grow justify-between">
                    <h4 className="font-serif text-xs sm:text-sm font-light text-white/95 leading-tight min-h-[36px] line-clamp-2">{p.name}</h4>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#6E4950]">
                      <span className="text-xs sm:text-sm text-[#DDA15E] font-bold">₹{p.price}</span>
                      <button onClick={() => handleOrder(p.name, p.price)} className="text-[10px] sm:text-xs text-white font-medium underline underline-offset-4 hover:text-[#DDA15E] transition-colors flex items-center gap-0.5">Order ➔</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* JEWELRY SECTION */}
        <div id="jewelry-section">
          <JewelrySection searchQuery={searchQuery} onOrder={handleOrder} products={products.jewelry} />
        </div>

        {/* HAIR SECTION */}
        <div id="hair-section">
          <HairSection searchQuery={searchQuery} onOrder={handleOrder} products={products.hair} />
        </div>

        {/* DECOR SECTION */}
        <div id="decor-section">
          <DecorSection searchQuery={searchQuery} onOrder={handleOrder} products={products.decor} />
        </div>

      </main>

      {/* 7. FOOTER */}
      <footer className="bg-white border-t border-[#F0EAE1] pt-12 pb-8 px-6 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h2 className="font-serif text-lg tracking-wider mb-2 text-[#4A3E3D]">SoulInResin</h2>
            <p className="text-xs text-[#766361] leading-relaxed max-w-xs">
              Handpoured resin jewellery, hair accessories and home décor. Every piece one of one.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <button onClick={triggerBespokeWhatsApp} className="flex items-center gap-2 bg-[#F3C579] text-slate-900 font-medium px-4 py-2 text-xs rounded-full hover:opacity-95 shadow-xs">
                <MessageCircle size={14} fill="currentColor" /> Chat on WhatsApp
              </button>
              <a href="https://www.instagram.com/soulinresin._09" target="_blank" rel="noreferrer" className="text-xs text-slate-700 hover:text-black font-semibold flex items-center gap-1">
                Instagram ↗
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">SHOP</h4>
            <div className="flex flex-col gap-2 text-xs font-medium text-slate-700">
              <button onClick={() => scrollToSection('jewelry-section')} className="text-left hover:underline">Jewellery</button>
              <button onClick={() => scrollToSection('hair-section')} className="text-left hover:underline">Hair Accessories</button>
              <button onClick={() => scrollToSection('decor-section')} className="text-left hover:underline">Home & Essentials</button>
              <button onClick={() => scrollToSection('rakhi-sec')} className="text-left hover:underline text-[#B5828C]">Rakhi Special ✦</button>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">QUICK LINKS</h4>
            <div className="flex flex-col gap-2 text-xs font-medium text-slate-700">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-left hover:underline">Home</button>
              <button onClick={() => scrollToSection('jewelry-section')} className="text-left hover:underline">Shop</button>
              <button onClick={triggerBespokeWhatsApp} className="text-left hover:underline">Bespoke order</button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-100 mt-10 pt-6 text-[10px] text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>© {new Date().getFullYear()} SoulInResin. All pieces handmade to order.</span>
          <span className="opacity-75">Crafted with Luxury Essence</span>
        </div>
      </footer>

      {/* 8. QUICK LINKS SIDE SLIDER BAR */}
      {isSliderOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 backdrop-blur-xs z-50 animate-fade-in" onClick={() => setIsSliderOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-[280px] bg-white z-50 shadow-2xl p-6 flex flex-col justify-between border-l border-slate-100 animate-slide-in">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
                <span className="font-serif text-base font-medium text-slate-800">Quick Links Catalog</span>
                <button onClick={() => setIsSliderOpen(false)} className="text-slate-400 hover:text-black"><X size={18} /></button>
              </div>

              <div className="flex gap-1.5 bg-slate-50 p-1 rounded-lg text-[10px] font-bold mb-4 overflow-x-auto scrollbar-none">
                {["Trending", "Best Selling", "Top Rated"].map((tab) => (
                  <button key={tab} onClick={() => setActiveSliderTab(tab)} className={`flex-1 py-1.5 px-2 rounded-md text-center transition-all ${activeSliderTab === tab ? 'bg-white shadow-xs text-slate-800' : 'text-slate-400'}`}>{tab}</button>
                ))}
              </div>

              <div className="flex flex-col gap-3 overflow-y-auto max-h-[60vh] pr-1">
                {getSliderItems().slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-slate-50/50 p-2 rounded-xl border border-slate-100">
                    <img src={item.img} alt="" className="w-10 h-10 object-cover rounded-lg" onError={(e) => { e.target.src = '/allshapenecklace.jpg'; }} />
                    <div className="flex flex-col min-w-0 flex-1">
                      <h5 className="font-serif text-xs text-slate-800 truncate">{item.name}</h5>
                      <span className="text-[10px] font-bold text-[#B5828C] mt-0.5">₹{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => { setIsSliderOpen(false); triggerBespokeWhatsApp(); }} className="w-full bg-[#B5828C] text-white text-xs font-bold uppercase tracking-widest py-3 rounded-full text-center hover:bg-[#9c6a73] transition-all">
              Chat Live Order ➔
            </button>
          </div>
        </>
      )}

    </div>
  );
}