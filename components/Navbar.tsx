"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const LOGO = "https://bevbobeverages.com/cdn/shop/files/BEVBO_-_dark_no_BG_1_1_1.png?v=1769080129";

const navLinks = [
  { label: "All Products", href: "/#products" },
  { label: "Popping Boba", href: "/product/bundle" },
  { label: "Tapioca Pearls", href: "/product/bundle" },
  { label: "Syrups", href: "/product/bundle" },
  { label: "Bundles", href: "/product/bundle" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { count, items, total, removeItem } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCartOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-[32px] left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white border-b border-[#ddd] shadow-sm" : "bg-white"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 h-[52px] flex items-center justify-between">
          <Link href="/" className="flex-shrink-0">
            <img src={LOGO} alt="Bevbo Beverages" className="h-8 w-auto object-contain" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-black hover:text-[#ff6a29] transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="p-2 text-black hover:text-[#ff6a29] transition-colors hidden sm:flex">
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button
              className="relative p-2 text-black hover:text-[#ff6a29] transition-colors"
              onClick={() => setCartOpen((v) => !v)}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {count > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#ff6a29] text-white text-[9px] font-bold flex items-center justify-center rounded-full leading-none">
                  {count}
                </span>
              )}
            </button>
            <button
              className="lg:hidden p-2 text-black"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-[#ddd]"
            >
              <div className="max-w-[1200px] mx-auto px-5 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium py-2 border-b border-[#f0f0f0] text-black hover:text-[#ff6a29] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[60]"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full max-w-[380px] bg-white z-[70] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#eee]">
                <h2 className="text-base font-bold text-black">Your Cart ({count})</h2>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 text-[#888] hover:text-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                    <ShoppingBag className="w-12 h-12 text-[#ddd]" />
                    <p className="text-[#888] text-sm font-normal">Your cart is empty</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="text-sm font-semibold text-[#ff6a29] hover:underline"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item, idx) => (
                      <div key={`${item.id}-${idx}`} className="flex gap-3 border-b border-[#f0f0f0] pb-4">
                        <div className="w-16 h-16 flex-shrink-0 bg-[#f5f5f5] overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-black leading-snug line-clamp-2">{item.name}</p>
                          {item.variant && (
                            <p className="text-[10px] text-[#888] mt-0.5 font-normal line-clamp-2">{item.variant}</p>
                          )}
                          <div className="flex items-center justify-between mt-1.5">
                            <span className="text-sm font-bold text-black">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-[#888]">Qty: {item.quantity}</span>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="text-[#ff6a29] hover:underline text-[10px]"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="px-5 py-4 border-t border-[#eee] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-black">Subtotal</span>
                    <span className="text-base font-bold text-black">Rs. {total.toLocaleString()}.00</span>
                  </div>
                  <p className="text-xs text-[#888] font-normal">Shipping calculated at checkout.</p>
                  <button className="w-full bg-[#ff6a29] text-white font-bold text-sm py-3.5 hover:bg-[#dc4300] transition-colors">
                    Checkout
                  </button>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="w-full border border-[#222] text-[#222] font-semibold text-sm py-3 hover:bg-[#222] hover:text-white transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
