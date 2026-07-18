import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function JewelrySection({ searchQuery = '', onOrder, products = [] }) {
  const [subFilter, setSubFilter] = useState('all');
  
    const [visibleCount, setVisibleCount] = useState(4);

  const subCategories = [
    { key: 'all', name: 'All Jewellery' },
    { key: 'necklaces', name: 'Necklaces' },
    { key: 'bracelets', name: 'Bracelets' },
    { key: 'bangles', name: 'Bangles' },
    { key: 'earrings', name: 'Earrings' },
    { key: 'combos', name: 'Combos' }
  ];

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSub = subFilter === 'all' ? true : p.subCat === subFilter;
    return matchesSearch && matchesSub;
  });

  
  const handleFilterChange = (key) => {
    setSubFilter(key);
    setVisibleCount(4); 
  };

  if (filtered.length === 0 && searchQuery) return null;

  return (
    <section id="jewelry-section" className="max-w-7xl mx-auto px-6 py-16 border-t border-[#F0EAE1]">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div className="text-left">
          <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B5828C] block">— Sub-Category Edit —</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[#332A29] mt-1">Floral Jewellery Collection</h2>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 font-sans text-xs font-medium">
          {subCategories.map((sub) => (
            <button
              key={sub.key}
              onClick={() => handleFilterChange(sub.key)}
              className={`px-4 py-2 rounded-full transition-all uppercase tracking-wider font-bold border ${
                subFilter === sub.key 
                  ? 'bg-[#B5828C] text-white border-[#B5828C] shadow-xs' 
                  : 'bg-white border-[#EADFCF] text-[#766361] hover:border-[#B5828C]'
              }`}
            >
              {sub.name}
            </button>
          ))}
        </div>
      </div>

     
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-400 font-sans text-sm bg-[#FBF9F6] rounded-2xl border border-dashed border-[#EADFCF]">
          🔮 No items found in this sub-category right now!
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filtered.slice(0, visibleCount).map((product, idx) => (
              <div key={idx} className="bg-white border border-[#F0EAE1] rounded-[24px] p-4 flex flex-col justify-between group hover:shadow-lg transition-all duration-300">
                <div className="aspect-square w-full rounded-[18px] overflow-hidden bg-[#FDFBF9] mb-4 relative border border-[#F4EFEA]">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" 
                    onError={(e) => { e.target.src = '/allshapenecklace.jpg'; }}
                  />
                  <button 
                    onClick={() => onOrder(product.name, product.price)}
                    className="absolute inset-x-3 bottom-3 bg-[#4A3E3D] text-white font-sans text-[11px] font-bold py-2.5 rounded-full flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm"
                  >
                    <MessageCircle size={14} /> Order via WhatsApp
                  </button>
                </div>
                <h4 className="font-serif text-base font-medium text-[#332A29] mb-2 text-left">{product.name}</h4>
                <div className="flex justify-between items-center pt-3 border-t border-[#F5EFEA]">
                  <span className="font-sans text-base font-bold text-[#B5828C]">{product.price}</span>
                  <button onClick={() => onOrder(product.name, product.price)} className="font-sans text-[11px] font-bold text-[#4A3E3D] hover:text-[#B5828C] transition-colors">Inquire Item →</button>
                </div>
              </div>
            ))}
          </div>

          {}
          {filtered.length > 4 && (
            <div className="mt-12 text-center">
              {visibleCount < filtered.length ? (
                <button
                  onClick={() => setVisibleCount(filtered.length)}
                  className="px-6 py-2.5 bg-white border border-[#EADFCF] text-[#4A3E3D] hover:border-[#B5828C] hover:text-[#B5828C] font-sans text-xs font-bold uppercase tracking-widest rounded-full transition-all shadow-2xs"
                >
                  Show More ({filtered.length - visibleCount} items) ↓
                </button>
              ) : (
                <button
                  onClick={() => {
                    setVisibleCount(4);
                    document.getElementById('jewelry-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="px-6 py-2.5 bg-white border border-[#EADFCF] text-[#4A3E3D] hover:border-[#B5828C] hover:text-[#B5828C] font-sans text-xs font-bold uppercase tracking-widest rounded-full transition-all shadow-2xs"
                >
                  Show Less ↑
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}