import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "About", path: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-[60px] h-[70px] md:h-[80px] w-full transition-colors duration-300 border-b ${
          isScrolled 
            ? "bg-[#050505] border-[rgba(255,255,255,0.08)]" 
            : "bg-transparent border-[rgba(255,255,255,0.08)]"
        } text-white`}
      >
        {/* Top Left: Futuristic white logo icon */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer z-50 hover:opacity-80 transition-opacity">
          <svg fill="white" className="w-[28px] h-[28px] md:w-[36px] md:h-[36px]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zM12 19L4.5 14.8v-5.6L12 13.5l7.5-4.3v5.6L12 19zM12 11.2L4.6 6.9L12 2.8l7.4 4.1L12 11.2z"/>
          </svg>
          <span className="font-display font-bold text-lg md:text-xl tracking-widest uppercase mt-0.5">VOIDWEAR</span>
        </Link>
        
        {/* Desktop Center Nav Links */}
        <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2 gap-12 text-[12px] tracking-[0.2em] uppercase font-semibold text-white/50">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path} 
                to={link.path} 
                className="relative py-2 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300"
              >
                <span className={isActive ? "text-white" : ""}>{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#E93A6D]"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}
        </div>

        {/* Desktop Right Contact Us */}
        <div className="hidden lg:flex gap-4">
          <Link to="/contact">
            <button className="px-6 py-2.5 bg-gradient-to-r from-[#E93A6D] to-[#C32B53] text-white font-bold uppercase tracking-widest text-xs hover:opacity-90 hover:drop-shadow-[0_0_15px_rgba(233,58,109,0.6)] hover:-translate-y-0.5 transition-all duration-300 drop-shadow-[0_0_15px_rgba(233,58,109,0.4)]">
              Contact Us
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="lg:hidden flex items-center justify-center text-white z-50 p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl flex flex-col items-center justify-center pt-20 px-6 lg:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full max-w-sm">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-xl tracking-[0.2em] font-semibold text-white/70 hover:text-white transition-colors">HOME</Link>
              <Link to="/collections" onClick={() => setIsOpen(false)} className="text-xl tracking-[0.2em] font-semibold text-white/70 hover:text-white transition-colors">COLLECTIONS</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="text-xl tracking-[0.2em] font-semibold text-white/70 hover:text-white transition-colors">ABOUT</Link>
              
              <div className="w-full h-px bg-white/10 my-4" />
              
              <Link to="/contact" onClick={() => setIsOpen(false)} className="w-full text-center">
                <button 
                  className="w-full py-4 bg-[#E93A6D] text-white font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(233,58,109,0.3)]"
                >
                  Contact Us
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

