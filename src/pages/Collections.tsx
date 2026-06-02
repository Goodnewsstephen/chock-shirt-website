import { motion } from "motion/react";
import { FeaturedCollection } from "@/src/components/FeaturedCollection";
import { Link } from "react-router-dom";

export function Collections() {
  const customEasing = [0.16, 1, 0.3, 1];

  const allCollections = [
    {
      title: "Core Essentials",
      desc: "The foundation of any wardrobe. Simple, clean, and classic fits.",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Monochrome Series",
      desc: "Black and white dominance for an unmatched elegant aesthetic.",
      img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Oversized Edit",
      desc: "Relaxed silhouettes and supreme comfort. Maximum style.",
      img: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Graphic Tees",
      desc: "Bold prints, unique branding, and expressive visual fashion.",
      img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Textured Fits",
      desc: "Premium ribbed fabrics and intricate heavy cotton knits.",
      img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Athleisure Premium",
      desc: "Sporty aesthetics merged with luxury finishes and materials.",
      img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop"
    }
  ];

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
          The <span className="text-[#E93A6D] drop-shadow-[0_0_20px_rgba(233,58,109,0.4)]">Collections</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
          className="max-w-2xl text-white/70 text-lg md:text-xl font-light leading-relaxed mb-6"
        >
          Explore our complete range of premium shirts, fashion statements, and custom apparel options designed for confidence.
        </motion.p>
      </section>

      {/* Reusing Home Component */}
      <FeaturedCollection />

      {/* Grid Collections */}
      <section className="w-full max-w-5xl mx-auto px-4 md:px-12 py-16 md:py-24">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-[clamp(1.25rem,4vw,1.875rem)] font-display font-bold leading-tight">
            Explore All Series
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {allCollections.map((collection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: customEasing, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#111] border border-white/5 mb-4">
                <img 
                  src={collection.img} 
                  alt={collection.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2">
                    <span className="text-[#E93A6D] font-semibold text-xs tracking-widest uppercase">Explore Series</span>
                    <svg className="w-4 h-4 text-[#E93A6D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-display font-bold mb-2 group-hover:text-[#E93A6D] transition-colors">{collection.title}</h3>
              <p className="text-white/50 text-sm font-light leading-relaxed">{collection.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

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
          <Link to="/contact">
            <button className="w-full sm:w-auto px-10 py-4 bg-[#FACC15] text-white font-body font-semibold uppercase tracking-widest text-[11px] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(250,204,21,0.4)] hover:bg-[#EAB308] transition-all duration-300 shadow-md rounded-full">
              Contact Us
            </button>
          </Link>
        </div>
      </motion.section>
    </main>
  );
}
