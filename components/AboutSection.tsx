"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const features = [
  { icon: "🚀", title: "Ready to Use", desc: "No cooking, no prep, no equipment. Just open and serve." },
  { icon: "👥", title: "For Everyone", desc: "Made for homes, cafés, events, and first-time users." },
  { icon: "⭐", title: "Consistent Quality", desc: "Reliable taste and texture in every serving." },
  { icon: "🎁", title: "Bundles", desc: "Mix and match your favorites and save more." },
  { icon: "✨", title: "Multiple Uses", desc: "Perfect for drinks, desserts, toppings, and more." },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <p className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl text-black mb-5">About Bevbo</h2>
            <p className="text-[#555] text-base leading-relaxed mb-5 font-normal">
              Bevbo was born from a simple question: why should amazing bubble tea only exist in expensive cafés? We set out to bring the full boba experience — the flavors, the fun, the freshness — directly to your home or business at a price that makes sense.
            </p>
            <p className="text-[#555] text-base leading-relaxed mb-8 font-normal">
              Today, Bevbo is Pakistan&apos;s leading supplier of premium popping boba, flavoured syrups, and powder mixes. Trusted by 100+ cafés and thousands of households across the country.
            </p>
            <Link href="/product/bundle" className="inline-block bg-[#ff6a29] text-white font-semibold px-7 py-3.5 text-sm hover:bg-[#dc4300] transition-colors">
              Shop Our Products
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }}>
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-square overflow-hidden bg-[#f5f5f5]"><img src={`${CDN}/WhatsApp_Image_2026-02-18_at_6.35.25_PM_1.jpg`} alt="Bevbo products" className="w-full h-full object-cover" /></div>
              <div className="aspect-square overflow-hidden bg-[#f5f5f5] mt-6"><img src={`${CDN}/WhatsApp_Image_2026-02-18_at_6.32.50_PM_1.jpg`} alt="Bevbo products" className="w-full h-full object-cover" /></div>
              <div className="aspect-square overflow-hidden bg-[#f5f5f5] -mt-6"><img src={`${CDN}/Artboard_2.jpg?v=1773050517`} alt="Bevbo lifestyle" className="w-full h-full object-cover" /></div>
              <div className="aspect-square overflow-hidden bg-[#f5f5f5]"><img src={`${CDN}/Artboard_3.jpg?v=1773050522`} alt="Bevbo lifestyle" className="w-full h-full object-cover" /></div>
            </div>
          </motion.div>
        </div>
        <div className="border-t border-[#eee] pt-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl text-black">Elevate Every Sip &amp; Bite</h2>
            <p className="text-[#555] text-sm mt-2 font-normal">Quality flavours designed for homes and cafés.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-[#fff4ee] flex items-center justify-center text-2xl">{f.icon}</div>
                <div>
                  <h4 className="text-sm font-bold text-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{f.title}</h4>
                  <p className="text-xs text-[#777] mt-1 leading-relaxed font-normal">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
