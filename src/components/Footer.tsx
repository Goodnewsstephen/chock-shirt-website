import { motion } from "motion/react";
import { useLocation } from "react-router-dom";

export function Footer() {
  const location = useLocation();
  const hideFooterBoxes = location.pathname === "/collections" || location.pathname === "/contact";

  return (
    <footer className="bg-[#050505] pt-16 pb-8 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto border-b border-white/10 pb-16 mb-10">
        {/* SEO Content Area */}
        {!hideFooterBoxes && (
          <div className="bg-white/5 p-6 md:p-8 text-xs md:text-sm text-white/50 font-light leading-relaxed max-w-4xl mx-auto rounded-sm border border-white/5">
            <h3 className="text-white/80 font-bold mb-3 uppercase tracking-widest text-xs font-mono">Premium Shirts, Polo Shirts & Custom Fashion</h3>
              <p className="mb-4">
                At Void Wears, we specialize in premium shirts, stylish polo shirts, custom t shirts, custom shirts, mens shirts, mens polo shirts, black shirts, and black polo shirts designed for modern fashion lovers.
              </p>
              <p>
                Our collections combine comfort, style, and quality to create fashion pieces that help people stand out confidently. Whether you are searching for everyday shirts, streetwear essentials, or personalized apparel, Void Wears provides modern fashion designed for confidence and individuality.
              </p>
            </div>
        )}
      </div>

      {/* Standard Footer Links */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
        <div className="md:col-span-2">
          <span className="font-display font-bold text-2xl tracking-widest uppercase mb-6 block text-white">Void Wears</span>
          <p className="text-white/50 font-light max-w-sm leading-relaxed">
            Premium shirts and modern fashion designed for confidence, comfort, and individuality.
          </p>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-white/80 font-mono">Collections</h4>
          <ul className="space-y-3 text-white/50 font-light">
            <li><a href="#" className="hover:text-white transition-colors">Premium Shirts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Polo Shirts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mens Shirts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Black Polo Shirts</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-white/80 font-mono">Services</h4>
          <ul className="space-y-3 text-white/50 font-light">
            <li><a href="#" className="hover:text-white transition-colors">Custom T Shirts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Custom Apparel</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-16 text-[10px] sm:text-xs font-mono text-white/30 tracking-widest uppercase">
        <p>&copy; 2026 Void Wears. All Rights Reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
