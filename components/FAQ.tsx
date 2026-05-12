"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { question: "What's the difference between Boba and Tapioca Pearls?", answer: "Popping boba has a thin gel-like skin filled with real fruit juice that bursts when you bite it — no cooking required. Tapioca pearls are chewy, starchy balls made from cassava root that need to be boiled for 20-30 minutes before serving." },
  { question: "How should I store my Bevbo products after opening?", answer: "Once opened, refrigerate popping boba and use within 2 weeks. Flavoured syrups can be kept at room temperature in a cool, dry place. Powder mixes should be kept sealed in their pouches in a dry pantry away from moisture." },
  { question: "Are your products suitable for home use or just businesses?", answer: "Both! We cater to everyone — from home enthusiasts experimenting with new flavors to professional cafés serving hundreds of drinks daily. All products work perfectly at any scale with no special equipment needed." },
  { question: "Do I need special equipment to use the powder mixes?", answer: "No special equipment is required. Our powder mixes dissolve in hot or cold water. For the smoothest texture, we recommend mixing with a splash of hot water first before adding cold milk or ice." },
  { question: "Can I buy Bevbo products in bulk for my shop?", answer: "Absolutely! We offer wholesale pricing for cafés, restaurants, and businesses. Contact us at bevbobeverages@gmail.com or call 021 34389781 for bulk pricing, minimum order quantities, and delivery arrangements." },
  { question: "How long does it take to prepare the tapioca pearls?", answer: "Standard black tapioca pearls require about 20-30 minutes of boiling followed by 20 minutes of soaking in sugar syrup. Our popping boba, on the other hand, requires zero prep time — just open the jar and serve." },
  { question: "How long will it take to receive my order?", answer: "Orders are processed within 1-2 business days. Standard delivery across Pakistan takes 3-4 working days. Wholesale and bulk orders may have separate timelines — contact us for details." },
  { question: "Can I return or exchange my order?", answer: "Due to food safety regulations, we cannot accept returns on opened products. If your order arrives damaged, incorrect, or compromised in any way, please contact us within 24 hours with photos and we will arrange a full replacement at no cost." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 bg-[#f7f7f7]">
      <div className="max-w-[900px] mx-auto px-5">
        <div className="text-center mb-12">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[#ff6a29] text-sm font-semibold uppercase tracking-widest mb-3">FAQ</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="text-3xl md:text-4xl text-black">Frequently Asked Questions</motion.h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white border border-[#eee] divide-y divide-[#f0f0f0]">
          {faqs.map((faq, i) => (
            <div key={i} className="px-6">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left text-sm font-semibold text-black hover:text-[#ff6a29] py-5 transition-colors gap-4"
                style={{ color: open === i ? "#ff6a29" : undefined }}
              >
                {faq.question}
                <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="text-[#555] text-sm leading-relaxed pb-5 font-normal">{faq.answer}</div>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
