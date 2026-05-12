import { UtensilsCrossed, Building2, CalendarCheck, Package } from "lucide-react";

const solutions = [
  { icon: <UtensilsCrossed className="w-7 h-7 text-[#ff6a29]" />, title: "Cafés & Restaurants", desc: "Serve great boba drinks with consistent results and premium supply." },
  { icon: <Building2 className="w-7 h-7 text-[#ff6a29]" />, title: "Offices & Corporates", desc: "Upgrade your office pantry with a modern refresh employees love." },
  { icon: <CalendarCheck className="w-7 h-7 text-[#ff6a29]" />, title: "Events & Catering", desc: "High-volume serving made simple for weddings, launches, and gatherings." },
  { icon: <Package className="w-7 h-7 text-[#ff6a29]" />, title: "Bulk & Wholesale", desc: "Competitive pricing with dependable supply for large-scale operations." },
];

export default function CorporateSolutions() {
  return (
    <section className="bg-[#ff6a29]">
      <div className="max-w-[1200px] mx-auto px-5 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl text-white mb-3">Corporate &amp; Business Solutions</h2>
          <p className="text-white/80 text-sm max-w-xl mx-auto leading-relaxed font-normal">
            Designed for cafés, offices, events and retail brands who need consistency, premium supply, and value at scale.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {solutions.map((s, i) => (
            <div key={i} className="bg-[#222] p-6 flex flex-col gap-3">
              {s.icon}
              <h3 className="text-white font-bold text-base" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{s.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed font-normal">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="tel:02134389781" className="bg-white text-[#ff6a29] font-bold text-sm px-7 py-3 hover:bg-[#111] hover:text-white transition-colors inline-flex items-center gap-2">Get In Touch</a>
          <a href="mailto:bevbobeverages@gmail.com" className="bg-transparent text-white font-bold text-sm px-7 py-3 border-2 border-white hover:bg-white hover:text-[#ff6a29] transition-colors inline-flex items-center gap-2">bevbobeverages@gmail.com</a>
        </div>
      </div>
    </section>
  );
}
