import React from 'react';

export default function BestSellerSlider() {
  const bestSellers = [
    { name: "Premium Pearl Detailing Bracelet", price: "₹349", img: "/pearlbracelet.jpg" },
    { name: "Custom Initial Letter Keychain", price: "₹149", img: "/letterkeychain.jpg" },
    { name: "Romantic Heart Resin Frame", price: "₹999", img: "/heartframe.jpg" },
    { name: "Pressed Petal French Barrette", price: "₹199", img: "/hairclip.jpg" }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8 text-center md:text-left">
        <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B5828C]">— Curated Favorites —</span>
        <h2 className="font-serif text-2xl md:text-3xl font-light text-[#332A29] mt-1">Our Best Sellers</h2>
      </div>

      <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
        {bestSellers.map((item, idx) => (
          <div key={idx} className="min-w-[220px] max-w-[220px] bg-white border border-[#F0EAE1] rounded-[24px] p-4 shrink-0 group hover:shadow-md transition-all">
            <div className="aspect-square w-full rounded-[18px] overflow-hidden bg-[#FDFBF9] mb-3">
              <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" onError={(e) => { e.target.src = '/pearlbracelet.jpg'; }} />
            </div>
            <h4 className="font-serif text-sm font-medium text-[#332A29] truncate mb-1">{item.name}</h4>
            <span className="font-sans text-xs font-bold text-[#B5828C]">{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}