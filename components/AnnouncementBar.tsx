export default function AnnouncementBar() {
  const msg = "Free Delivery on Orders Over PKR 3000";
  const items = Array(8).fill(msg);

  return (
    <div className="bg-[#111] text-white text-[11px] font-semibold py-2 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-marquee">
        {items.map((text, i) => (
          <span key={i} className="mx-6 flex items-center gap-2 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a29] inline-block" />
            {text}
          </span>
        ))}
        {items.map((text, i) => (
          <span key={`dup-${i}`} className="mx-6 flex items-center gap-2 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a29] inline-block" />
            {text}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
      `}</style>
    </div>
  );
}
