import { motion } from "motion/react";
import { About as AboutSection } from "@/src/components/About";
import { Features } from "@/src/components/Features";
import { Testimonials } from "@/src/components/Testimonials";

export function About() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <main className="bg-[#050505] text-white min-h-screen pt-[100px] overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center mb-16 md:mb-24 mt-8 md:mt-16 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: customEasing }}
          className="font-orbitron font-bold text-[clamp(2.5rem,8vw,5.5rem)] tracking-[0.08em] leading-[1.1] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-6"
        >
          Our <span className="text-[#E93A6D] drop-shadow-[0_0_20px_rgba(233,58,109,0.4)]">Story</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
          className="max-w-2xl text-white/70 text-lg md:text-xl font-light leading-relaxed mb-6"
        >
          We are redefining the boundaries of style, creating apparel that empowers and inspires. Here is how Void Wears began.
        </motion.p>
      </section>

      <AboutSection />
      
      {/* Vision */}
      <section className="relative max-w-5xl mx-auto py-16 px-6 md:px-12">
         <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: customEasing }}
            className="w-full bg-[#111]/50 border border-white/5 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 group hover:border-[#E93A6D]/30 hover:shadow-[0_10px_30px_-10px_rgba(233,58,109,0.1)] transition-all duration-700 rounded-sm"
          >
             <div className="flex-1">
                <h3 className="font-orbitron text-2xl md:text-3xl font-bold uppercase mb-4 tracking-widest text-[#E93A6D]">The Vision</h3>
                <p className="text-white/70 leading-relaxed font-light mb-4">
                  Void Wears was born out of a desire to create clothing that is not just worn, but experienced. We believe in the power of minimalism mixed with bold accents, creating a visual language that speaks volumes without saying a word.
                </p>
                <p className="text-white/70 leading-relaxed font-light">
                  Our commitment to quality ensures that every seam, every thread, and every design element serves a purpose. We don't just follow trends; we aim to set them by focusing on timeless comfort and enduring style.
                </p>
             </div>
             <div className="flex-1 w-full h-[300px] border border-white/10 bg-[#0a0a0a] overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop"
                  alt="Vision"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                />
             </div>
          </motion.div>
      </section>

      <Features />
      <Testimonials />
    </main>
  );
}
