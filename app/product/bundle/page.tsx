"use client";

import { useState } from "react";
import { Minus, Plus, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HowToCraft from "@/components/product/HowToCraft";
import Reviews from "@/components/product/Reviews";
import RelatedProducts from "@/components/product/RelatedProducts";
import CorporateSolutions from "@/components/product/CorporateSolutions";
import LifestyleStrip from "@/components/product/LifestyleStrip";

const GALLERY = [
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_10.jpg?v=1773050564",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_11.jpg?v=1773054994",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_12.jpg?v=1773097297",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_13.jpg?v=1773097315",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_14.jpg?v=1773097417",
];

const RIBBON_COLORS = [
  { name: "Black", hex: "#222222" },
  { name: "Pink", hex: "#f472b6" },
  { name: "Blue", hex: "#60a5fa" },
  { name: "Yellow", hex: "#facc15" },
];

const POPPING_BOBA = [
  { name: "Blueberry", img: "https://bevbobeverages.com/cdn/shop/files/pb_1.jpg?v=1774880132" },
  { name: "Strawberry", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_6.jpg?v=1774610537" },
  { name: "Mango", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_5.jpg?v=1774610536" },
  { name: "Lychee", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_7.jpg?v=1774610536" },
  { name: "Banana", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_3.jpg?v=1774610535" },
  { name: "Peach", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_4.jpg?v=1774610537" },
  { name: "Pineapple", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_11.jpg?v=1774610536" },
  { name: "Coconut", img: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_9.jpg?v=1774610536" },
];

const SYRUPS = [
  { name: "Strawberry", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_25_a37d6a9e-7083-45ff-9aef-864d7f034481.jpg?v=1773057736" },
  { name: "Mango", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_26_bfe1f14d-7c87-496e-8ce4-05af9ebdb7b0.jpg?v=1773096921" },
  { name: "Lychee", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_29_31f736df-6969-4d81-92f6-030c379a4b02.jpg?v=1773096933" },
  { name: "Peach", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_30_6fc467d5-60e1-46a7-97ab-d590e235c673.jpg?v=1773096942" },
  { name: "Blueberry", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_31.jpg?v=1773096954" },
  { name: "Pineapple", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_32.jpg?v=1773096961" },
];

const POWDERS = [
  { name: "Brown Sugar", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_27_5ebc71b9-6bbc-4d16-b39b-190a4c1d7012.jpg?v=1773057758" },
  { name: "Chocolate", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_28_8322afff-450c-46d6-b2db-06955772d5bb.jpg?v=1773057766" },
  { name: "Coffee", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_33.jpg?v=1773096973" },
  { name: "Honeydew", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_34.jpg?v=1773096986" },
  { name: "Taro", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_35.jpg?v=1773097009" },
  { name: "Matcha", img: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_36.jpg?v=1773097017" },
];

function FlavorGrid({
  label,
  hint,
  options,
  selected,
  onSelect,
}: {
  label: string;
  hint: string;
  options: { name: string; img: string }[];
  selected: string;
  onSelect: (name: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-semibold text-black">
          {label}{" "}
          <span className="text-[#ff6a29] text-xs font-normal ml-1">
            ({selected ? "1/1" : "0/1"} selected)
          </span>
        </p>
        <span className="text-xs text-[#888]">{hint}</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {options.map((opt) => {
          const isSelected = selected === opt.name;
          return (
            <button
              key={opt.name}
              onClick={() => onSelect(isSelected ? "" : opt.name)}
              className={`flex flex-col items-center gap-1 border-2 p-1.5 transition-all text-center ${
                isSelected
                  ? "border-[#ff6a29] bg-[#fff4ee]"
                  : "border-[#eee] hover:border-[#ff6a29] cursor-pointer"
              }`}
            >
              <div className="w-full aspect-square overflow-hidden bg-[#f5f5f5]">
                <img src={opt.img} alt={opt.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-[10px] font-medium text-[#333] leading-tight">{opt.name}</span>
              {isSelected && (
                <span className="w-3 h-3 bg-[#ff6a29] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 10 10" fill="white" className="w-2 h-2">
                    <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProductPage() {
  const [activeImg, setActiveImg] = useState(0);
  const [ribbon, setRibbon] = useState("Black");
  const [boba, setBoba] = useState("");
  const [syrup, setSyrup] = useState("");
  const [powder, setPowder] = useState("");
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  const { addItem } = useCart();

  const isReady = boba !== "" && syrup !== "" && powder !== "";

  function handleAddToCart() {
    if (!isReady) {
      toast.error("Please complete your selections", {
        description: "Select 1 Popping Boba, 1 Syrup, and 1 Powder Mix flavour.",
      });
      return;
    }
    setAdding(true);
    setTimeout(() => {
      for (let i = 0; i < qty; i++) {
        addItem({
          id: "gift-box",
          name: "Bevbo Customizable Bubble Tea Gift Box",
          price: 3400,
          image: GALLERY[0],
          variant: `${ribbon} | ${boba} | ${syrup} | ${powder}`,
        });
      }
      toast.success("Added to cart!", { description: `${qty}x Gift Box added successfully.` });
      setAdding(false);
    }, 600);
  }

  return (
    <div className="flex flex-col min-h-screen w-full bg-white overflow-hidden">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 pt-[72px]">
        {/* Breadcrumb */}
        <div className="max-w-[1200px] mx-auto px-5 py-3">
          <nav className="flex items-center gap-1 text-xs text-[#888]">
            <Link href="/" className="hover:text-[#ff6a29] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/product/bundle" className="hover:text-[#ff6a29] transition-colors">Bundles</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#333]">Bevbo Customizable Bubble Tea Gift Box</span>
          </nav>
        </div>

        {/* Product detail */}
        <div className="max-w-[1200px] mx-auto px-5 pb-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

            {/* Gallery */}
            <div>
              <div className="aspect-square overflow-hidden bg-[#f7f7f7] mb-3 border border-[#eee]">
                <img src={GALLERY[activeImg]} alt="Bevbo Gift Box" className="w-full h-full object-cover transition-opacity duration-300" />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {GALLERY.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 border-2 overflow-hidden transition-colors ${activeImg === i ? "border-[#ff6a29]" : "border-[#eee] hover:border-[#ccc]"}`}
                  >
                    <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#ff6a29]">Bevbo Beverages</span>
              </div>
              <h1 className="text-2xl md:text-3xl text-black mb-3 leading-tight">
                Bevbo Customizable<br />Bubble Tea Gift Box
              </h1>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-bold text-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>Rs. 3,400.00</span>
                <span className="text-base text-[#999] line-through font-normal">Rs. 4,200.00</span>
                <span className="text-xs font-bold text-white bg-[#ff6a29] px-2 py-0.5">SAVE 19%</span>
              </div>

              <p className="text-sm text-[#555] leading-relaxed mb-6 font-normal border-b border-[#eee] pb-6">
                The Bevbo Signature Gift Box is a premium, fully customizable bundle for bubble tea lovers. It includes your choice of flavour in popping boba, flavoured syrup, and powder mix, and 25 boba straws. Perfect for personal enjoyment, celebrations, corporate gifting, or a thoughtful surprise.
              </p>

              {/* Ribbon Color */}
              <div className="mb-5">
                <p className="text-sm font-semibold text-black mb-2">
                  Ribbon Color: <span className="font-normal text-[#555]">{ribbon}</span>
                </p>
                <div className="flex gap-2">
                  {RIBBON_COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setRibbon(c.name)}
                      title={c.name}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${ribbon === c.name ? "border-[#ff6a29] scale-110" : "border-transparent hover:border-[#ccc]"}`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Flavor selectors — each allows only 1 selection */}
              <div className="space-y-5 mb-6">
                <FlavorGrid
                  label="Popping Boba"
                  hint="Choose 1"
                  options={POPPING_BOBA}
                  selected={boba}
                  onSelect={setBoba}
                />
                <FlavorGrid
                  label="Flavoured Syrup"
                  hint="Choose 1"
                  options={SYRUPS}
                  selected={syrup}
                  onSelect={setSyrup}
                />
                <FlavorGrid
                  label="Powder Mix"
                  hint="Choose 1"
                  options={POWDERS}
                  selected={powder}
                  onSelect={setPowder}
                />
              </div>

              {!isReady && (
                <p className="text-xs text-[#ff6a29] font-medium mb-4">
                  Please select 1 flavour for each category to add to cart.
                </p>
              )}

              {/* Quantity + Add to Cart */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center border border-[#ddd]">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-11 flex items-center justify-center hover:bg-[#f5f5f5] transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="w-10 h-11 flex items-center justify-center hover:bg-[#f5f5f5] transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className={`flex-1 h-11 font-semibold text-sm transition-colors ${isReady ? "bg-[#ff6a29] text-white hover:bg-[#dc4300]" : "bg-[#222] text-white hover:bg-[#333]"} ${adding ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {adding ? "Adding..." : isReady ? "Add to Cart" : "Select Flavours to Continue"}
                </button>
              </div>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t border-[#eee] grid grid-cols-3 gap-4 text-center">
                {[
                  { icon: "🚚", label: "Free delivery", sub: "Orders over PKR 3000" },
                  { icon: "📦", label: "Dispatched in", sub: "3-4 working days" },
                  { icon: "✉️", label: "Need help?", sub: "bevbobeverages@gmail.com" },
                ].map((b, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="text-xl">{b.icon}</span>
                    <span className="text-xs font-semibold text-black">{b.label}</span>
                    <span className="text-[10px] text-[#888] font-normal">{b.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <HowToCraft />
        <Reviews />
        <RelatedProducts />
        <CorporateSolutions />
        <LifestyleStrip />
      </main>

      <Footer />
    </div>
  );
}
