"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const related = [
  { id: "powder-pack", slug: "/product/bundle", name: "Powder Mixes - Pack of 4", price: 1690, image: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_27_5ebc71b9-6bbc-4d16-b39b-190a4c1d7012.jpg?v=1773057758" },
  { id: "lychee-syrup", slug: "/product/bundle", name: "Lychee Flavoured Syrup", price: 1150, image: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_25_a37d6a9e-7083-45ff-9aef-864d7f034481.jpg?v=1773057736" },
  { id: "strawberry-boba", slug: "/product/bundle", name: "Strawberry Popping Boba", price: 1500, image: "https://bevbobeverages.com/cdn/shop/files/popping-boba-pi_6.jpg?v=1774610537" },
  { id: "tapioca-pearls", slug: "/product/bundle", name: "Black Tapioca Pearls", price: 1700, image: "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_28_8322afff-450c-46d6-b2db-06955772d5bb.jpg?v=1773057766" },
];

export default function RelatedProducts() {
  const { addItem } = useCart();

  return (
    <section className="py-16 bg-[#f7f7f7] border-t border-[#eee]">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="text-2xl text-black mb-8 text-center">You May Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {related.map((product) => (
            <div key={product.id} className="bg-white border border-[#eee] hover:border-[#ff6a29] transition-colors group flex flex-col">
              <Link href={product.slug}>
                <div className="aspect-square overflow-hidden bg-[#f5f5f5] cursor-pointer">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <Link href={product.slug}>
                  <h3 className="text-sm font-bold text-black mb-1 hover:text-[#ff6a29] transition-colors leading-snug cursor-pointer">{product.name}</h3>
                </Link>
                <p className="text-sm font-semibold text-black mt-auto mb-3">Rs. {product.price.toLocaleString()}.00</p>
                <button
                  className="w-full bg-[#222] text-white text-xs font-semibold py-2.5 hover:bg-[#ff6a29] transition-colors"
                  onClick={() => {
                    addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
                    toast.success("Added to cart", { description: product.name });
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
