import { motion } from "motion/react";
import { ShieldCheck, Award } from "lucide-react";

import imgStack from "../assets/images/folded_tshirts_stack_1780116986479.png";
import imgRack from "../assets/images/hanging_tshirts_rack_1780117007132.png";
import imgWoman from "../assets/images/woman_holding_mug_1780117030197.png";

export function AboutServices() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-[#050505] relative z-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        
        {/* Left Side: Image Gallery Grid */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: customEasing }}
          className="flex gap-4 md:gap-6 w-full"
        >
          {/* First column (Stacked images) */}
          <div className="flex flex-col gap-4 md:gap-6 flex-1">
            <div className="w-full aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden bg-[#111] shadow-2xl relative group">
              <img 
                src={imgStack} 
                alt="Stacked T-Shirts" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl md:rounded-3xl pointer-events-none" />
            </div>
            <div className="w-full aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden bg-[#111] shadow-2xl relative group">
              <img 
                src={imgRack} 
                alt="Hanging T-Shirts" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl md:rounded-3xl pointer-events-none" />
            </div>
          </div>

          {/* Second column (Tall image) */}
          <div className="flex-1 rounded-2xl md:rounded-3xl overflow-hidden bg-[#111] shadow-2xl relative group mt-8 md:mt-12">
            <img 
              src={imgWoman} 
              alt="Woman holding mug in t-shirt" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl md:rounded-3xl pointer-events-none" />
          </div>
        </motion.div>

        {/* Right Side: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
          className="flex flex-col"
        >
          <span className="text-[#E93A6D] font-display text-xs md:text-sm font-bold uppercase mb-4 tracking-wider">
            About Us
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold leading-[1.1] mb-6">
            We Want To Give You The Best Services
          </h2>
          <p className="text-white/70 text-sm leading-relaxed mb-10 font-light">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col group">
              <ShieldCheck className="w-8 h-8 text-[#E93A6D] mb-4 group-hover:scale-110 transition-transform duration-500 ease-out" strokeWidth={1.5} />
              <h3 className="text-lg font-bold font-display mb-2">Guaranteed Results</h3>
              <p className="text-white/60 text-xs font-light leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col group">
              <Award className="w-8 h-8 text-[#E93A6D] mb-4 group-hover:scale-110 transition-transform duration-500 ease-out" strokeWidth={1.5} />
              <h3 className="text-lg font-bold font-display mb-2">Quality Services</h3>
              <p className="text-white/60 text-xs font-light leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
