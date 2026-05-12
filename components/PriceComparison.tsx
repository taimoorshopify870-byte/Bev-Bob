"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import Link from "next/link";

const cafeItems = ["Rs. 400–800 per glass", "Long queues & wait times", "Limited flavor options", "No customization", "Travel & parking hassle"];
const homeItems = ["As low as Rs. 75 per glass", "Ready in seconds", "10+ flavors to mix & match", "Fully customizable", "Delivered to your door"];

export default function PriceComparison() {
  return (
    <section className="py-16" style={{ backgroundColor: "#ff6a29" }}>
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-10">
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl text-white mb-3">
            Why Pay More for the Same Sip?
          </motion.h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-[#222] p-6 md:p-8">
            <div className="text-center mb-6">
              <span className="text-4xl">☕</span>
              <h3 className="text-white text-xl font-bold mt-2" style={{ fontFamily: "'Archivo Black', sans-serif" }}>Cafe Boba costs:</h3>
            </div>
            <ul className="space-y-3">
              {cafeItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white/70 font-normal">
                  <X className="w-4 h-4 text-red-400 flex-shrink-0" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white p-6 md:p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff6a29] text-white text-[10px] font-bold px-3 py-1">BETTER CHOICE</div>
            <div className="text-center mb-6">
              <span className="text-4xl">🏠</span>
              <h3 className="text-black text-xl font-bold mt-2" style={{ fontFamily: "'Archivo Black', sans-serif" }}>Boba at home costs:</h3>
            </div>
            <ul className="space-y-3">
              {homeItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#333] font-normal">
                  <Check className="w-4 h-4 text-[#ff6a29] flex-shrink-0" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <h3 className="text-2xl md:text-3xl text-white font-bold mb-6" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
            Make it at Home &amp; Save Up to <span className="underline underline-offset-4">Rs. 4,000</span> Every Month
          </h3>
          <Link href="/product/bundle" className="inline-block bg-white text-[#ff6a29] font-bold text-sm px-8 py-4 hover:bg-[#222] hover:text-white transition-colors">
            Start Saving Now →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
