import React from 'react';

export default function AboutSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 bg-[#FBF9F6] rounded-[32px] my-12 border border-[#F2ECE4]">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-sm border border-[#EADFCF] h-[300px]">
          <img 
            src="/about.jpg" 
            alt="About SoulInResin" 
            className="w-full h-full object-cover" 
            onError={(e) => { e.target.src = '/hero-bg.jpg'; }}
          />
        </div>
        <div className="w-full md:w-1/2 text-left">
          <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B5828C] block mb-2">— Our Story —</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[#332A29] mb-4">Poured with Intention, Preserved with Love</h2>
          <p className="font-sans text-sm text-slate-500 font-light leading-relaxed mb-4">
            SoulInResin की शुरुआत एक सिंपल आईडिया से हुई थी—जिंदगी के सबसे खूबसूरत और अनमोल पलों को हमेशा के लिए संजो कर रखना। हम आपकी शादियों के फूल, खास यादें और प्रकृति की सुंदरता को क्रिस्टल क्लियर रेजिन में ढालते हैं।
          </p>
          <p className="font-sans text-sm text-slate-500 font-light leading-relaxed">
            हमारा हर एक क्रिएशन 100% हैंडक्राफ्टेड है, जिसका मतलब है कि जो पीस आपके पास है, वो पूरी दुनिया में सिर्फ आपके लिए ही बना है।
          </p>
        </div>
      </div>
    </section>
  );
}