"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const posts = [
  { id: 1, category: "Café Secrets", title: "The Secret Behind Crowd-Favorite Drinks: It's All in the Ingredients", excerpt: "What separates a forgettable drink from one that keeps customers coming back? We break down the science behind it.", image: `${CDN}/Artboard_11.jpg?v=1773054994`, href: "#blog" },
  { id: 2, category: "Business", title: "From Classic to Creative: Build the Perfect Beverage Menu with Bevbo", excerpt: "A practical guide to building a versatile, crowd-pleasing menu with just a handful of premium ingredients.", image: `${CDN}/Artboard_26_bfe1f14d-7c87-496e-8ce4-05af9ebdb7b0.jpg?v=1773096921`, href: "#blog" },
  { id: 3, category: "Boba Science", title: "Why Boba is the Drink You Didn't Know You Needed", excerpt: "From texture to taste — explore why millions worldwide can't stop sipping on bubble tea.", image: `${CDN}/Artboard_29_31f736df-6969-4d81-92f6-030c379a4b02.jpg?v=1773096933`, href: "#blog" },
];

export default function Blog() {
  return (
    <section id="blog" className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-2">Journal</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="text-3xl md:text-4xl text-black">Featured Blogs</motion.h2>
          </div>
          <motion.a initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} href="#" className="flex items-center gap-2 text-sm font-semibold text-[#222] hover:text-[#ff6a29] transition-colors shrink-0">
            View all <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.a key={post.id} href={post.href} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group bg-white flex flex-col border border-[#eee] hover:border-[#ff6a29] transition-colors duration-300">
              <div className="aspect-[16/10] overflow-hidden bg-[#f0f0f0]">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#ff6a29] bg-[#fff4ee] px-2.5 py-1 mb-3 self-start">{post.category}</span>
                <h3 className="text-sm font-bold text-black leading-snug mb-2 group-hover:text-[#ff6a29] transition-colors" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{post.title}</h3>
                <p className="text-xs text-[#777] leading-relaxed mb-4 flex-1 font-normal">{post.excerpt}</p>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#222] group-hover:text-[#ff6a29] transition-colors mt-auto">Read More <ArrowRight className="w-3.5 h-3.5" /></span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
