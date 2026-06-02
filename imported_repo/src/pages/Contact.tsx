import { motion } from "motion/react";
import { ContactSection } from "@/src/components/ContactSection";
import { Link } from "react-router-dom";

export function Contact() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <main className="bg-[#050505] text-white min-h-screen pt-[100px] px-4 overflow-hidden flex flex-col justify-center">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center mb-8 md:mb-12 mt-4 text-center border border-white/5 rounded-2xl overflow-hidden py-12 px-4 bg-[#111]/30 flex-shrink-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=2600&auto=format&fit=crop" 
            alt="Void Wears Hero" 
            className="w-full h-full object-cover opacity-30 object-top" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]/20" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: customEasing }}
            className="font-orbitron font-bold text-[clamp(2rem,6vw,4rem)] tracking-[0.08em] leading-[1.1] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-4"
          >
            Let's Talk <span className="text-[#E93A6D] drop-shadow-[0_0_20px_rgba(233,58,109,0.4)]">Style</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
            className="max-w-2xl text-white/80 text-base md:text-lg font-light leading-relaxed"
          >
            Have a question about our shirts, custom apparel, orders, or collections? We’d love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <ContactSection />

      {/* Footer CTA */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: customEasing }}
        className="w-full bg-[#F3EFE6] text-[#333] py-16 px-4 text-center border-t border-black/10"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-semibold text-[clamp(2.5rem,5vw,4rem)] uppercase mb-6 text-[#E93A6D]">Find Your Fit</h2>
          <p className="text-[#555] font-body text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
            Whether you’re exploring our classic styles or creating your own custom apparel, start building your perfect wardrobe today.
          </p>
          <Link to="/collections">
            <button className="w-full sm:w-auto px-10 py-4 bg-[#FACC15] text-white font-body font-semibold uppercase tracking-widest text-[11px] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(250,204,21,0.4)] hover:bg-[#EAB308] transition-all duration-300 shadow-md rounded-full">
              Explore Collections
            </button>
          </Link>
        </div>
      </motion.section>
    </main>
  );
}
