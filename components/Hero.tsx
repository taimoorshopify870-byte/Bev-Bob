"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

export default function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #fff9f0 0%, #fff3e0 40%, #fce4d0 100%)" }}>
      <div className="max-w-[1200px] mx-auto px-5 py-10 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="z-10"
          >
            <h1 className="text-5xl md:text-6xl lg:text-[68px] text-black leading-[1.05] mb-5">
              Pop, Chew, and Sip Your<br />
              <span style={{ color: "#ff6a29" }}>Favorite Flavors</span>
            </h1>
            <p className="text-base text-[#555] mb-8 max-w-lg leading-relaxed font-normal">
              Premium popping boba, flavoured syrups, and powder mixes — designed for homes, cafés, and every occasion in between.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/product/bundle"
                className="bg-[#ff6a29] text-white font-semibold px-8 py-4 text-sm hover:bg-[#dc4300] transition-colors inline-block"
              >
                Shop Now
              </Link>
              <Link
                href="/product/bundle"
                className="bg-white text-[#222] font-semibold px-8 py-4 text-sm border border-[#222] hover:bg-[#222] hover:text-white transition-colors inline-block"
              >
                View Bundles
              </Link>
            </div>

            <div className="flex items-center gap-8 mt-10 pt-8 border-t border-[#e8d5c0]">
              {[
                { num: "100+", label: "Cafés Served" },
                { num: "10+", label: "Boba Flavors" },
                { num: "3-4", label: "Day Delivery" },
              ].map((s, i) => (
                <div key={i} className={i > 0 ? "border-l border-[#e8d5c0] pl-8" : ""}>
                  <p className="text-2xl font-bold text-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{s.num}</p>
                  <p className="text-sm text-[#888] mt-0.5 font-normal">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative h-[420px] md:h-[500px] flex items-center justify-center"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src={`${CDN}/Union_1.png`}
                alt="Bevbo splash"
                className="w-full h-full object-contain opacity-30 absolute inset-0"
              />
            </div>
            <div className="relative w-full h-full">
              <img src={`${CDN}/Layer_1_1.png`} alt="Popping Boba" className="absolute top-0 left-4 w-48 md:w-56 object-contain drop-shadow-xl" style={{ transform: "rotate(-8deg)" }} />
              <img src={`${CDN}/Layer_2.png`} alt="Flavoured Syrup" className="absolute top-4 right-4 w-40 md:w-48 object-contain drop-shadow-xl" style={{ transform: "rotate(6deg)" }} />
              <img src={`${CDN}/Layer_3.png`} alt="Powder Mix" className="absolute bottom-10 left-8 w-44 md:w-52 object-contain drop-shadow-xl" style={{ transform: "rotate(5deg)" }} />
              <img src={`${CDN}/Layer_4.png`} alt="Product 4" className="absolute bottom-4 right-8 w-40 md:w-48 object-contain drop-shadow-xl" style={{ transform: "rotate(-5deg)" }} />
              <img src={`${CDN}/i1_1.png`} alt="Bevbo hero" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 md:w-64 object-contain drop-shadow-2xl z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
