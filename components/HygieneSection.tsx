"use client";

import { motion } from "framer-motion";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const standards = [
  { icon: "🏭", title: "Hygienic Manufacturing", desc: "All products are manufactured in certified hygienic facilities following strict quality protocols." },
  { icon: "✅", title: "Quality Tested", desc: "Every batch is lab-tested for purity, consistency, and safety before it reaches you." },
  { icon: "🤝", title: "Minimal Human Contact", desc: "Automated processes minimize handling to maintain maximum hygiene throughout production." },
  { icon: "📦", title: "Secure Packaging", desc: "Tamper-evident, airtight packaging ensures freshness from our facility to your door." },
];

export default function HygieneSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-3">Quality Assurance</p>
            <h2 className="text-3xl md:text-4xl text-black mb-8">Hygiene You Can Trust</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {standards.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="border border-[#eee] p-5 hover:border-[#ff6a29] transition-colors">
                  <span className="text-2xl mb-3 block">{s.icon}</span>
                  <h3 className="text-sm font-bold text-black mb-1.5" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{s.title}</h3>
                  <p className="text-xs text-[#777] leading-relaxed font-normal">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] overflow-hidden bg-[#f5f5f5]">
              <img src={`${CDN}/Artboard_4.jpg?v=1773050527`} alt="Bevbo quality manufacturing" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-2/5 aspect-square border-4 border-white overflow-hidden shadow-xl bg-[#f5f5f5]">
              <img src={`${CDN}/image_5.png`} alt="Quality certified" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
