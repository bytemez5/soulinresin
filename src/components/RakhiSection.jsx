import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

export default function RakhiSection({ searchQuery = '', onOrder }) {
  const products = [
    { name: 'Traditional Kanku-Chokha Rakhi', price: '₹150', img: '/kankuchokharakhi.jpg' },
    { name: 'Sacred Mantra Resin Rakhi', price: '₹150', img: '/mantrarakhi.jpg' },
    { name: 'Bespoke Photo Resin Rakhi', price: '₹150', img: '/photorakhi.jpg' },
    { name: 'Personalized Name Resin Rakhi', price: '₹150', img: '/namerakhi.jpg' }
  ];

  const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  if (filtered.length === 0 && searchQuery) return null;

  return (
    <section id="rakshabandhan-special" className="w-full bg-[#4E2E35] text-[#FDFBF9] py-16 px-6 rounded-[32px] my-8 overflow-hidden shadow-inner max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#6E4950] pb-6 mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#DDA15E] font-sans text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles size={13} /> Trending Limited season
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-wide">The Rakshabandhan Edit</h2>
        </div>
        <div className="rounded-full bg-[#5D3A41] border border-[#7A535A] px-4 py-1.5 font-sans text-[11px] font-bold tracking-widest text-[#E7C5CB]">
          FLAT ₹150 EACH
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((product, idx) => (
          <div key={idx} className="bg-[#5E3A41] border border-[#6E4950] rounded-[24px] p-4 flex flex-col justify-between group hover:shadow-2xl transition-all duration-300">
            <div className="aspect-square w-full rounded-[18px] overflow-hidden bg-[#4E2E35] mb-4 relative">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" onError={(e) => { e.target.src = '/photorakhi.jpg'; }} />
              <button 
                onClick={() => onOrder(product.name, product.price)}
                className="absolute inset-x-3 bottom-3 bg-[#25D366] text-white font-sans text-[11px] font-bold uppercase py-2.5 rounded-full flex items-center justify-center gap-1.5 shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
              >
                <MessageCircle size={14} /> Buy on WhatsApp
              </button>
            </div>
            <h4 className="font-serif text-lg font-light text-[#FDFBF9] mb-3">{product.name}</h4>
            <div className="flex justify-between items-center pt-3 border-t border-[#6E4950]">
              <span className="font-sans text-base font-bold text-[#DDA15E]">{product.price}</span>
              <button onClick={() => onOrder(product.name, product.price)} className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#FDFBF9] hover:text-[#DDA15E] transition-colors underline decoration-[#DDA15E] underline-offset-4">Order →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}