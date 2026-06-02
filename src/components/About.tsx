import { motion } from "motion/react";
import poloImage from "../assets/images/black_polo_mockup_1779927273454.png";

export function About() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] text-[#333]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[350px] sm:h-[450px] md:h-auto group"
        >
          <div className="w-full h-full bg-white rounded-sm relative overflow-hidden flex items-center justify-center border border-black/5">
            <img 
              src={poloImage} 
              alt="Void Wears Polo Shirt" 
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.5s] ease-out mix-blend-multiply" 
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex flex-col justify-center py-4 md:py-6"
        >
          <div className="inline-block relative mb-6">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#E93A6D] tracking-wide mb-2">
              Fashion That Combines Style, Comfort & Confidence
            </h2>
            <div className="relative h-[2px] bg-[#E93A6D]/40 w-full sm:w-[80%] max-w-[300px]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#E93A6D] rotate-45" />
            </div>
          </div>
          <div className="space-y-4 text-[#555] font-body text-sm lg:text-base font-normal leading-relaxed">
            <p>
              Void Wears is more than just a clothing brand. We are a modern shirt store focused on helping people express themselves through premium fashion. Our goal is to provide stylish, comfortable, and versatile shirts that fit seamlessly into everyday life.
            </p>
            <p>
              From clean minimalist designs to bold custom pieces, every product is made with attention to detail, quality craftsmanship, and modern aesthetics.
            </p>
            <p className="border-l-2 border-[#E93A6D] pl-4 text-[#333] font-semibold">
              We believe fashion should not only look good but also feel good.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
