"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const moods = [
  { name: "Fun & Fruity", desc: "Bright, juicy flavors that burst with freshness. Perfect for lemonades, mocktails, and summer drinks.", image: `${CDN}/Group_419_2x_97af55d5-69b8-4ebe-8dd4-8bdcf5133e17.png`, color: "#ff6a29", bg: "#1a0500" },
  { name: "Classic Café", desc: "Smooth, balanced flavors inspired by café-style bubble tea. Great for milk teas and everyday treats.", image: `${CDN}/Group_420_2x_22319cea-9da0-471e-8b88-8b2426bfd5e9.png`, color: "#f5a623", bg: "#1a0e00" },
  { name: "Refreshing", desc: "Subtle, refreshing flavors for a clean and easy sip. Best for chilled drinks and light desserts.", image: `${CDN}/Group_421_2x_f0aa2539-0b21-44df-b13f-9004a16e89d2.png`, color: "#22c55e", bg: "#001a08" },
  { name: "Party Mode", desc: "Bold, colorful flavors made for sharing and celebrations. Ideal for parties, gatherings, and desserts.", image: `${CDN}/Artboard_1.jpg?v=1773050467`, color: "#e879f9", bg: "#1a0018" },
];

export default function MoodSection() {
  return (
    <section className="py-16 bg-[#111]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-12">
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl text-white">
            What&apos;s your <span style={{ color: "#ff6a29" }}>mood</span> today?
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {moods.map((mood, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link href="/product/bundle" className="block overflow-hidden group cursor-pointer relative" style={{ backgroundColor: mood.bg }}>
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img src={mood.image} alt={mood.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-90" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${mood.bg}dd 0%, transparent 50%)` }} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-white text-lg font-bold mb-1" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{mood.name}</h3>
                  <p className="text-white/70 text-xs leading-relaxed font-normal line-clamp-2">{mood.desc}</p>
                  <span className="inline-block mt-3 text-xs font-bold uppercase tracking-wider" style={{ color: mood.color }}>Shop Now →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
