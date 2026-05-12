import Link from "next/link";

const CDN = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files";
const BOBA_CDN = "https://bevbobeverages.com/cdn/shop/files";

const categories = [
  { name: "Popping Boba", href: "/product/bundle", image: `${BOBA_CDN}/popping-boba-pi_9.jpg?v=1774610536`, bg: "#fff0f5", border: "#ffc0d0" },
  { name: "Tapioca Pearls", href: "/product/bundle", image: `${CDN}/Artboard_28_8322afff-450c-46d6-b2db-06955772d5bb.jpg?v=1773057766`, bg: "#f5f0ff", border: "#c9b0ff" },
  { name: "Flavoured Syrups", href: "/product/bundle", image: `${CDN}/Artboard_25_a37d6a9e-7083-45ff-9aef-864d7f034481.jpg?v=1773057736`, bg: "#fff8f0", border: "#ffd0a0" },
  { name: "Powder Mixes", href: "/product/bundle", image: `${CDN}/powder-mixes-pack-4.png`, bg: "#f0fff4", border: "#a0e0b0" },
  { name: "Accessories", href: "/product/bundle", image: `${CDN}/Artboard_28_8322afff-450c-46d6-b2db-06955772d5bb.jpg?v=1773057766`, bg: "#f0f8ff", border: "#a0c8f0" },
];

export default function CategoriesStrip() {
  return (
    <section className="py-8 bg-white border-b border-[#eee]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex gap-4 overflow-x-auto pb-2 justify-center flex-wrap">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="flex flex-col items-center gap-2 flex-shrink-0 group cursor-pointer"
            >
              <div
                className="w-20 h-20 rounded-full overflow-hidden border-2 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center"
                style={{ backgroundColor: cat.bg, borderColor: cat.border }}
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-semibold text-[#333] text-center group-hover:text-[#ff6a29] transition-colors max-w-[80px] leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
