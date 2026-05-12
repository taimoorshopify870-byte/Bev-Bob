"use client";

import { motion } from "framer-motion";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const feedImages = [
  { src: `${CDN}/bevbo-insta-feed_2.jpg`, alt: "Customer enjoying Bevbo boba" },
  { src: `${CDN}/bevbo-insta-feed_3.jpg`, alt: "Bevbo products" },
  { src: `${CDN}/bevbo-insta-feed_4.jpg`, alt: "Boba drinks at home" },
  { src: `${CDN}/bevbo-insta-feed_5.jpg`, alt: "Bevbo lifestyle" },
  { src: `${CDN}/bevbo-insta-feed_7.jpg`, alt: "Popping boba" },
  { src: `${CDN}/bevbo-insta-feed-a_1.png`, alt: "Bevbo customer" },
  { src: `${CDN}/bevbo-insta-feed-a_2.png`, alt: "Beverages" },
  { src: `${CDN}/bevbo-insta-feed-a_3.png`, alt: "Boba drinks" },
];

export default function ClientsSection() {
  return (
    <section className="py-16 bg-[#fbf3e4]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-10">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-3">Community</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="text-3xl md:text-4xl text-black">Clients Carry Sip &amp; Bite</motion.h2>
          <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#555] text-sm mt-3 font-normal">Follow us @bevbobeverages — tag us to be featured</motion.p>
        </div>
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {feedImages.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="aspect-square overflow-hidden bg-[#f0e8d8] group cursor-pointer">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-6">
          <a href="https://instagram.com/bevbobeverages" target="_blank" rel="noopener noreferrer" className="inline-block border border-[#222] text-[#222] text-sm font-semibold px-7 py-3 hover:bg-[#222] hover:text-white transition-colors">
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
