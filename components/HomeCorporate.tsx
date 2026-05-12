"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, Building2, CalendarCheck, Package } from "lucide-react";

const solutions = [
  { icon: <UtensilsCrossed className="w-6 h-6 text-[#ff6a29]" />, title: "Cafés & Restaurants", desc: "Serve great boba with consistent premium supply at wholesale pricing." },
  { icon: <Building2 className="w-6 h-6 text-[#ff6a29]" />, title: "Offices & Corporates", desc: "Upgrade your office pantry with a modern, refreshing experience." },
  { icon: <CalendarCheck className="w-6 h-6 text-[#ff6a29]" />, title: "Events & Catering", desc: "High-volume serving made simple for weddings, launches and gatherings." },
  { icon: <Package className="w-6 h-6 text-[#ff6a29]" />, title: "Bulk & Wholesale", desc: "Competitive pricing with dependable supply for large-scale operations." },
];

export default function HomeCorporate() {
  return (
    <section id="corporate" className="py-16 bg-[#ff6a29]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-10">
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl text-white mb-3">Corporate &amp; Business Solutions</motion.h2>
          <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="text-white/80 text-sm font-normal max-w-lg mx-auto">
            Designed for cafés, offices, events and retail brands who need consistency, premium supply, and value at scale.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {solutions.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-[#222] p-5 flex flex-col gap-3">
              {s.icon}
              <h3 className="text-white font-bold text-sm" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{s.title}</h3>
              <p className="text-white/60 text-xs leading-relaxed font-normal">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="tel:02134389781" className="bg-white text-[#ff6a29] font-bold text-sm px-7 py-3.5 hover:bg-[#111] hover:text-white transition-colors">Get In Touch</a>
          <a href="mailto:bevbobeverages@gmail.com" className="bg-transparent text-white font-bold text-sm px-7 py-3.5 border-2 border-white hover:bg-white hover:text-[#ff6a29] transition-colors">bevbobeverages@gmail.com</a>
        </div>
      </div>
    </section>
  );
}
