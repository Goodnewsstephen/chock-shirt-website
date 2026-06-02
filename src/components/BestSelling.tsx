import { motion } from "motion/react";
import { ShoppingCart, Star } from "lucide-react";

import tee1 from "../assets/images/motivational_vibes_tee_1780116671089.png";
import tee2 from "../assets/images/classic_crewneck_tee_1780116694729.png";
import tee3 from "../assets/images/everyday_comfort_tee_1780116710271.png";
import tee4 from "../assets/images/premium_cotton_tshirt_1780116727230.png";

const products = [
  {
    image: tee1,
    title: "Motivational Vibes Tee",
    desc: "Soft cotton tee with a retro beach .",
  },
  {
    image: tee2,
    title: "Classic Crewneck Tee",
    desc: "Soft cotton tee with a retro beach .",
  },
  {
    image: tee3,
    title: "Everyday Comfort Tee",
    desc: "Soft cotton tee with a retro beach .",
  },
  {
    image: tee4,
    title: "Premium Cotton T-Shirt",
    desc: "Soft cotton tee with a retro beach .",
  }
];

export function BestSelling() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: customEasing }}
          className="mb-10 text-left"
        >
          <div className="inline-block relative mb-4">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#E93A6D] tracking-wide mb-2">
              Our Best-Selling Bulk T-Shirts
            </h2>
            <div className="relative h-[2px] bg-[#E93A6D]/40 w-full sm:w-[80%] max-w-[300px]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#E93A6D] rotate-45" />
            </div>
          </div>
          <p className="text-[#444] font-body text-sm md:text-base font-normal">
            Choose from our most popular styles, perfect for large group orders and corporate events.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: customEasing, delay: idx * 0.15 }}
              className="bg-[#F5F2EA] rounded-sm border border-black/5 overflow-hidden flex flex-col group hover:-translate-y-2 hover:border-[#E93A6D]/30 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(233,58,109,0.15)]"
            >
              <div className="relative w-full pb-[100%] overflow-hidden bg-white">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-sm md:text-base font-semibold font-body text-[#333] mb-2">{product.title}</h3>
                <p className="text-xs md:text-sm text-[#555] font-body font-normal mb-4 flex-grow leading-relaxed">{product.desc}</p>
                
                <div className="flex items-center text-xs md:text-sm text-[#333] mb-3 font-body font-medium">
                  <span className="mr-2 font-semibold">Add Quantity</span>
                  <span className="text-[#666] mx-1 cursor-pointer hover:text-black transition-colors">25</span>
                  <span className="text-[#666] mx-1 cursor-pointer hover:text-black transition-colors">50</span>
                  <span className="text-[#666] mx-1 cursor-pointer hover:text-black transition-colors">75</span>
                </div>
                
                <div className="flex items-center text-xs md:text-sm text-[#333] mb-5 font-body font-medium">
                  <span className="mr-2 font-semibold">Reviews :</span>
                  <div className="flex text-[#FACC15]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <button className="w-full bg-[#FACC15] hover:bg-[#EAB308] text-white text-sm font-body font-medium py-2.5 rounded-full flex items-center justify-center gap-2 transition-colors duration-300">
                  Select Options
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
