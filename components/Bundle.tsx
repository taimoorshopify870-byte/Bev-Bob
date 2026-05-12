"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const bundles = [
  {
    id: "best-value",
    name: "Best Value Bundle",
    price: 11500,
    original: 15500,
    save: 25,
    includes: ["3x Popping Boba (any flavors)", "3x Flavoured Syrups", "3x Powder Mixes", "50x Boba Straws FREE"],
    image: `${CDN}/Artboard_10.jpg?v=1773050564`,
    badge: "Most Popular",
    badgeColor: "#ff6a29",
  },
  {
    id: "gift-box",
    name: "Bubble Tea Gift Box",
    price: 3400,
    original: 4200,
    save: 19,
    includes: ["1x Popping Boba", "1x Flavoured Syrup", "1x Powder Mix", "25x Boba Straws + Gift Ribbon"],
    image: `${CDN}/bevbo-gift-box_1_1e4844c3-60c7-49ec-9ec3-104d21975673.jpg`,
    badge: "Customizable",
    badgeColor: "#8b5cf6",
  },
];

export default function Bundle() {
  return (
    <section id="bundles" className="py-16 bg-[#fbf3e4]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-12">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-3">Bundles</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="text-3xl md:text-4xl text-black mb-3">Save with Bundles</motion.h2>
          <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#555] text-sm font-normal max-w-lg mx-auto">
            Mix your favorite flavors and save more when you bundle. Perfect for homes and cafés.
          </motion.p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {bundles.map((bundle, i) => (
            <motion.div key={bundle.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="bg-white border border-[#eee] hover:border-[#ff6a29] transition-colors group flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#f5f5f5]">
                <img src={bundle.image} alt={bundle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider" style={{ backgroundColor: bundle.badgeColor }}>{bundle.badge}</span>
                  <span className="bg-[#ff6a29] text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">SAVE {bundle.save}%</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-black mb-3" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{bundle.name}</h3>
                <ul className="space-y-2 mb-5 flex-1">
                  {bundle.includes.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-[#555] font-normal">
                      <Check className="w-3.5 h-3.5 text-[#ff6a29] flex-shrink-0" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-[#f0f0f0]">
                  <div>
                    <span className="text-sm text-[#999] line-through font-normal block">Rs. {bundle.original.toLocaleString()}</span>
                    <span className="text-2xl font-bold text-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>Rs. {bundle.price.toLocaleString()}</span>
                  </div>
                  <Link href="/product/bundle" className="bg-[#222] text-white font-semibold text-sm px-6 py-3 hover:bg-[#ff6a29] transition-colors inline-block">
                    Customize &amp; Order
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
