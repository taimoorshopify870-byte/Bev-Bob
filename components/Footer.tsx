"use client";

import { useState } from "react";
import { Facebook, Instagram } from "lucide-react";

const LOGO = "https://bevbobeverages.com/cdn/shop/files/BEVBO_-_dark_no_BG_1_1_1.png?v=1769080129";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  return (
    <footer className="bg-[#111] text-white">
      <div className="max-w-[1200px] mx-auto px-5 pt-14 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <img src={LOGO} alt="Bevbo Beverages" className="h-9 w-auto object-contain mb-4 brightness-0 invert" />
            <ul className="space-y-2 mt-3">
              <li><a href="mailto:bevbobeverages@gmail.com" className="text-sm text-white/60 hover:text-[#ff6a29] transition-colors font-normal">bevbobeverages@gmail.com</a></li>
              <li><a href="tel:+923040802674" className="text-sm text-white/60 hover:text-[#ff6a29] transition-colors font-normal">+92 304 0802674</a></li>
            </ul>
            <div className="flex gap-2 mt-5">
              <a href="#" className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-[#ff6a29] hover:border-[#ff6a29] transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
              <a href="#" className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-[#ff6a29] hover:border-[#ff6a29] transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-white">Quick Links</h4>
            <ul className="space-y-2.5">
              {[{ label: "Home", href: "/" }, { label: "About Us", href: "#" }, { label: "Popping Boba", href: "#products" }, { label: "Flavoured Syrup", href: "#products" }, { label: "Powder Mixes", href: "#products" }, { label: "Tapioca Pearls", href: "#" }, { label: "Accessories", href: "#" }, { label: "Blogs", href: "#blog" }, { label: "Contact Us", href: "#" }].map((l) => (
                <li key={l.label}><a href={l.href} className="text-sm text-white/60 hover:text-[#ff6a29] transition-colors font-normal">{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-white">Information</h4>
            <ul className="space-y-2.5">
              {["About Us", "Shipping Policy", "Privacy Policy", "Terms of Service"].map((l) => (
                <li key={l}><a href="#" className="text-sm text-white/60 hover:text-[#ff6a29] transition-colors font-normal">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-white">Join the Bevbo Community</h4>
            <p className="text-sm text-white/60 mb-4 leading-relaxed font-normal">Sign up for special offers, new arrivals, and insider updates.</p>
            {subbed ? (
              <p className="text-[#ff6a29] text-sm font-semibold">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSubbed(true); }} className="flex">
                <input type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm px-3 py-2.5 focus:outline-none focus:border-[#ff6a29] min-w-0" />
                <button type="submit" className="bg-[#ff6a29] text-white text-xs font-bold px-4 py-2.5 hover:bg-[#dc4300] transition-colors shrink-0">Subscribe</button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/30 text-xs">
          <p>Copyright {new Date().getFullYear()} Bevbo All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
