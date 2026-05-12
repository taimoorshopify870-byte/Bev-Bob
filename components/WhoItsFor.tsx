"use client";

import { motion } from "framer-motion";

const benefits = [
  { emoji: "⚡", title: "Zero Effort Energy", sub: "Just mix. Sip. Done.", desc: "No cooking, no prep, no special equipment. Open, mix, and enjoy in seconds.", color: "#fff4ee", border: "#ffd0b0" },
  { emoji: "💰", title: "Wallet-Smart (Not Budget-Sad)", sub: "More flavor. Less spend.", desc: "Get café-quality flavors at a fraction of the cost. Save thousands every month.", color: "#f0fff4", border: "#a0e0b0" },
  { emoji: "☕", title: "Café Feels, Home Comfort", sub: "Main-character energy, minus the bill.", desc: "Bring the café experience home. Impress guests, pamper yourself, every single day.", color: "#f5f0ff", border: "#c9b0ff" },
  { emoji: "🌍", title: "Built for Real Life", sub: "Anytime. Anywhere. Any mood.", desc: "Whether it's a quiet evening or a big celebration — Bevbo fits every moment.", color: "#fffbf0", border: "#ffd0a0" },
];

export default function WhoItsFor() {
  return (
    <section className="py-16 bg-[#f7f7f7]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-12">
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl text-black">
            Why Bevbo Just Makes Sense
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.45 }} className="border-2 p-6 flex flex-col gap-3 hover:shadow-lg transition-shadow" style={{ backgroundColor: b.color, borderColor: b.border }}>
              <span className="text-3xl">{b.emoji}</span>
              <div>
                <h3 className="text-base font-bold text-black leading-snug" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{b.title}</h3>
                <p className="text-[#ff6a29] text-xs font-semibold mt-0.5">{b.sub}</p>
              </div>
              <p className="text-sm text-[#555] leading-relaxed font-normal">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
