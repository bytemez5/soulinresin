import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function EssentialsSection({ searchQuery = '', onOrder }) {
  const products = [
    { name: "Romantic Heart Resin Frame", price: "₹999", img: "/heartframe.jpg" },
    { name: "Custom Initial Letter Keychain", price: "₹149", img: "/letterkeychain.jpg" },
    { name: "Deep Rose Petal Luxury Phone Cover", price: "₹499", img: "/iphonecover.jpg" },
    { name: "Royal Rose Petal Statement Clutch", price: "₹1799", img: "/rosepetalbag.jpg" },
    { name: "Mantra Infused Spiritual Frame", price: "₹899", img: "/mantraframe.jpg" },
    { name: "Anime Character Premium Bookmark", price: "₹149", img: "/animebookmark.jpg" }
  ];

  const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  if (filtered.length === 0 && searchQuery) return null;

  return (
    <section id="decor-section" className="max-w-7xl mx-auto px-6 py-16 border-t border-[#F0EAE1]">
      <div className="mb-10 text-center md:text-left">
        <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#A26967]">— Atelier Studio Creations —</span>
        <h2 className="font-serif text-3xl md:text-4xl font-light text-[#332A29] mt-1">Home Decor & Lifestyle Essentials</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((product, idx) => (
          <div key={idx} className="bg-white border border-[#F0EAE1] rounded-[24px] p-4 flex flex-col justify-between group hover:shadow-xl transition-all duration-500">
            <div className="aspect-[3/4] w-full rounded-[18px] overflow-hidden bg-[#FDFBF9] mb-4 relative border border-[#F4EFEA]">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" onError={(e) => { e.target.src = '/heartframe.jpg'; }} />
              <button 
                onClick={() => onOrder(product.name, product.price)}
                className="absolute inset-x-3 bottom-3 bg-[#4A3E3D] text-white font-sans text-[11px] font-bold py-2.5 rounded-full flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
              >
                <MessageCircle size={14} /> Order via WhatsApp
              </button>
            </div>
            <div className="px-2 text-center pb-2">
              <h4 className="font-serif text-lg font-light text-[#332A29] mb-2">{product.name}</h4>
              <span className="font-sans text-base font-bold text-[#B5828C] block mb-4">{product.price}</span>
            </div>
            <button 
              onClick={() => onOrder(product.name, product.price)} 
              className="border-t border-slate-100 pt-3 text-[11px] font-sans font-bold uppercase tracking-widest text-[#4A3E3D] hover:text-[#B5828C] text-center w-full transition-colors"
            >
              Reserve on WhatsApp →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}