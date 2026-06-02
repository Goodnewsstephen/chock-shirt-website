import { motion } from "motion/react";
import blackPolo from "../assets/images/black_polo_mockup_1779927273454.png";

const collections = [
  {
    title: "Premium Shirts",
    desc: "Explore modern shirts designed with clean fits, premium fabrics, and timeless aesthetics.",
  },
  {
    title: "Mens Shirts",
    desc: "Upgrade your wardrobe with versatile shirts designed for confidence and comfort.",
  },
  {
    title: "Black Shirts",
    desc: "Timeless, bold, and versatile — designed to elevate any outfit with a premium feel.",
  },
  {
    title: "Custom Textures",
    desc: "Create personalized fashion that reflects your identity. Perfect for brands and creators.",
  }
];

export function FeaturedCollection() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] text-[#333]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <span className="text-[#E93A6D] font-mono text-xs tracking-widest uppercase mb-2 block font-semibold">Collection 02</span>
            <div className="inline-block relative">
              <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#E93A6D] tracking-wide mb-1">
                Discover Our Best-Selling Shirts
              </h2>
              <div className="relative h-[2px] bg-[#E93A6D]/40 w-full">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#E93A6D] rotate-45" />
              </div>
            </div>
          </div>
          <button className="text-xs md:text-sm font-semibold uppercase tracking-widest border-b border-[#333]/30 pb-1 hover:border-[#333] transition-colors font-body text-[#333]">
            View All Series
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#F5F2EA] border border-black/5 rounded-sm overflow-hidden min-h-[400px] flex flex-col justify-end p-5 md:p-6"
          >
            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#EAE6DF] to-transparent z-10" />
            <img 
              src={blackPolo} 
              alt="Black Polo Shirt" 
              className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-105 group-hover:brightness-110 transition-all duration-700 ease-out z-0 mix-blend-multiply" 
            />
            <div className="relative z-20">
              <h3 className="text-lg md:text-xl font-heading font-semibold mb-2 text-[#333]">Black Polo Shirts</h3>
              <p className="text-[#555] font-body text-xs md:text-sm max-w-md font-normal leading-relaxed">
                The perfect balance of classy and casual. Our black polo shirts deliver clean aesthetics and all-day comfort.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {collections.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
                className="bg-[#F5F2EA] p-5 rounded-sm hover:-translate-y-1 hover:bg-[#FDFCF8] transition-all duration-500 border border-black/5 hover:border-[#E93A6D]/30 hover:shadow-[0_10px_30px_-10px_rgba(233,58,109,0.15)] flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-base md:text-lg font-heading font-semibold mb-2 text-[#444] transition-colors">{item.title}</h3>
                  <p className="text-[#666] text-[11px] md:text-sm font-body font-normal leading-relaxed transition-colors">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#E93A6D] transition-colors cursor-pointer group-hover:text-[#333]">
                    Explore
                  </span>
                  <span className="text-[#E93A6D] text-xs group-hover:translate-x-1 transition-all group-hover:text-[#333]">&rarr;</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
