const images = [
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_31.jpg?v=1773096954",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_32.jpg?v=1773096961",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_33.jpg?v=1773096973",
  "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_34.jpg?v=1773096986",
];

export default function LifestyleStrip() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4">
      {images.map((src, i) => (
        <div key={i} className="aspect-square overflow-hidden bg-[#f0f0f0]">
          <img src={src} alt={`Bevbo lifestyle ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      ))}
    </div>
  );
}
