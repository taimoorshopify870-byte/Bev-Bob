"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const BOBA_CDN = "https://bevbobeverages.com/cdn/shop/files";
const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";

const bestSellers = [
  { id: "strawberry-boba", name: "Strawberry Popping Boba", price: 850, image: `${BOBA_CDN}/popping-boba-pi_6.jpg?v=1774610537`, tag: "Best Seller", badge: "#ff6a29" },
  { id: "mango-boba", name: "Mango Popping Boba", price: 850, image: `${BOBA_CDN}/popping-boba-pi_5.jpg?v=1774610536`, tag: "Popular", badge: "#f5a623" },
  { id: "lychee-boba", name: "Lychee Popping Boba", price: 850, image: `${BOBA_CDN}/popping-boba-pi_7.jpg?v=1774610536`, tag: null, badge: null },
  { id: "peach-boba", name: "Peach Popping Boba", price: 850, image: `${BOBA_CDN}/popping-boba-pi_4.jpg?v=1774610537`, tag: null, badge: null },
  { id: "passion-boba", name: "Passionfruit Popping Boba", price: 850, image: `${BOBA_CDN}/popping-boba-pi_1_afd338b4-a4bc-4333-98b0-fcc022d35c5d.jpg`, tag: null, badge: null },
  { id: "lychee-syrup", name: "Lychee Flavoured Syrup", price: 1150, image: `${CDN}/flavoured-syrup_6_02587b00-755c-45c8-811f-e9ad403fac0f.jpg`, tag: "New", badge: "#22c55e" },
  { id: "mango-syrup", name: "Mango Flavoured Syrup", price: 1150, image: `${CDN}/flavoured-syrup_1_0c603ef8-f835-45d2-a8d4-2ece277d899b.jpg`, tag: null, badge: null },
  { id: "powder-pack", name: "Powder Mixes - Pack of 4", price: 1690, image: `${CDN}/Artboard_27_5ebc71b9-6bbc-4d16-b39b-190a4c1d7012.jpg?v=1773057758`, tag: "Value Pack", badge: "#8b5cf6" },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

export default function Products() {
  const { addItem } = useCart();

  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-2">Shop</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="text-3xl md:text-4xl text-black">Best Sellers</motion.h2>
          </div>
          <Link href="/product/bundle" className="text-sm font-semibold text-[#222] border-b border-[#222] hover:text-[#ff6a29] hover:border-[#ff6a29] transition-colors pb-0.5">View All →</Link>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {bestSellers.map((product) => (
            <motion.div key={product.id} variants={item} className="group border border-[#eee] bg-white hover:border-[#ff6a29] transition-colors duration-300 flex flex-col">
              <Link href="/product/bundle">
                <div className="relative aspect-square overflow-hidden bg-[#f7f7f7] cursor-pointer">
                  {product.tag && (
                    <span className="absolute top-2 left-2 z-10 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5" style={{ backgroundColor: product.badge || "#ff6a29" }}>
                      {product.tag}
                    </span>
                  )}
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <Link href="/product/bundle">
                  <h3 className="text-xs md:text-sm font-bold text-black mb-1 hover:text-[#ff6a29] transition-colors cursor-pointer leading-snug" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center justify-between mt-auto pt-3">
                  <span className="text-sm font-bold text-black">Rs. {product.price.toLocaleString()}</span>
                  <button
                    className="bg-[#222] text-white text-[10px] font-semibold px-2.5 py-1.5 hover:bg-[#ff6a29] transition-colors"
                    onClick={() => {
                      addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
                      toast.success("Added to cart!", { description: product.name });
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
