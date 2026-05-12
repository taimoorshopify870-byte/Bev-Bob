const VIDEO_1 = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_15.jpg?v=1773097323";
const VIDEO_2 = "https://cdn.shopify.com/s/files/1/0750/9049/3578/files/Artboard_16.jpg?v=1773097332";

const steps = [
  { number: "Step 1", title: "Choose Your Base", desc: "For Creamy: Mix Taro Brand 1 Powder (makes 5-8) sachet with milk, tea, or soda.\nFor Fruity Refreshers: Mix the Flavoured Syrup into water, tea, or soda." },
  { number: "Step 2", title: "Customize", desc: "Adjust sweetness by adding more syrup to your fruit tea, or a splash to your milk if you're feeling adventurous. No cooking or prep required." },
  { number: "Step 3", title: "Add the Pop", desc: "Top your drink with a scoop of Popping Boba. These juicy pearls are ready to serve straight from the jar for an instant burst of flavor." },
];

export default function HowToCraft() {
  return (
    <section className="bg-[#111] py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex gap-4 justify-center lg:justify-start">
            {[VIDEO_1, VIDEO_2].map((src, i) => (
              <div key={i} className="relative w-[160px] md:w-[200px] flex-shrink-0">
                <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-[#222]">
                  <img src={src} alt={`How to make step ${i + 1}`} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                  <div className="w-11 h-11 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg viewBox="0 0 24 24" fill="#ff6a29" className="w-5 h-5 ml-0.5"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl text-white mb-8">
              How to Craft Your<br /><span style={{ color: "#ff6a29" }}>Perfect Drink</span>
            </h2>
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#ff6a29] flex items-center justify-center text-white text-xs font-bold">{i + 1}</div>
                  <div>
                    <p className="text-[#ff6a29] text-xs font-bold uppercase tracking-widest mb-1">{step.number}</p>
                    <h4 className="text-white font-bold text-base mb-1">{step.title}</h4>
                    <p className="text-white/60 text-sm leading-relaxed font-normal whitespace-pre-line">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
