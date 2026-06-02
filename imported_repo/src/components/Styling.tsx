import { motion } from "motion/react";

export function Styling() {
  const styles = [
    { title: "Casual Everyday Look", desc: "Pair a polo shirt with jeans and sneakers for a clean, effortless outfit." },
    { title: "Streetwear Style", desc: "Combine oversized shirts with cargos and accessories for a bold modern aesthetic." },
    { title: "Smart Casual Fashion", desc: "Wear a black polo shirt with chinos and loafers for a refined premium look." },
    { title: "Minimalist Outfit", desc: "Stick with neutral tones like black, white, and grey for timeless fashion styling." },
  ];

  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] overflow-hidden relative text-[#333]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E93A6D]/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <div className="inline-block relative mb-4">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#E93A6D] tracking-wide mb-2">
              Style Your Shirts With Confidence
            </h2>
            <div className="relative h-[2px] bg-[#E93A6D]/40 w-full sm:w-[80%] max-w-[300px] mx-auto">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#E93A6D] rotate-45" />
            </div>
          </div>
          <p className="text-[#444] font-body text-sm md:text-base font-normal">
            Fashion is about self-expression. Our shirts are designed to fit multiple styles and occasions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {styles.map((style, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="bg-[#F5F2EA] border border-black/5 p-6 rounded-sm hover:-translate-y-2 hover:border-[#E93A6D]/30 hover:shadow-[0_10px_30px_-10px_rgba(233,58,109,0.15)] transition-all duration-500"
            >
              <div className="w-8 h-1 bg-[#E93A6D] mb-4" />
              <h3 className="text-base font-semibold font-body text-[#333] mb-2">{style.title}</h3>
              <p className="text-[#555] font-body text-xs md:text-sm font-normal leading-relaxed">
                {style.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
