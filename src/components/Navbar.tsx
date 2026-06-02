import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "COLLECTIONS", path: "/collections" },
    { name: "ABOUT", path: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Assuming Hero is 100vh
      if (window.scrollY > window.innerHeight - 80) {
        setIsScrolledPastHero(true);
      } else {
        setIsScrolledPastHero(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-[60px] h-[80px] lg:h-[100px] w-full text-white transition-all duration-300 ${
          isScrolledPastHero 
            ? "bg-black border-b border-white/5" 
            : "bg-black/20 backdrop-blur-md"
        }`}
      >
        {/* Mobile View ( < md ) */}
        <div className="flex md:hidden items-center justify-between w-full relative z-10">
           <Link to="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-[32px] h-[32px] flex items-center justify-center">
              <svg fill="white" className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zM12 19L4.5 14.8v-5.6L12 13.5l7.5-4.3v5.6L12 19zM12 11.2L4.6 6.9L12 2.8l7.4 4.1L12 11.2z"/>
              </svg>
            </div>
            <span className="font-bold text-[18px] tracking-widest uppercase">VOIDWEAR</span>
          </Link>
          <button 
            className="w-10 h-10 flex items-center justify-center text-white"
            onClick={() => setIsOpen(true)}
          >
             <Menu className="w-8 h-8" strokeWidth={1.5} />
          </button>
        </div>

        {/* Tablet & Desktop View ( >= md ) */}
        <div className="hidden md:flex items-center w-full justify-between">
           <div className="flex items-center gap-4 lg:gap-0">
             {/* Tablet Hamburger Layout */}
             <button 
               className="flex lg:hidden w-10 h-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition-colors"
               onClick={() => setIsOpen(true)}
             >
               <Menu className="w-5 h-5 text-white" />
             </button>

             {/* Top Left: Logo */}
             <Link to="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
               <div className="w-[36px] h-[36px] flex items-center justify-center">
                 <svg fill="white" className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                   <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zM12 19L4.5 14.8v-5.6L12 13.5l7.5-4.3v5.6L12 19zM12 11.2L4.6 6.9L12 2.8l7.4 4.1L12 11.2z"/>
                 </svg>
               </div>
               <span className="font-bold text-[22px] tracking-widest uppercase hidden sm:block">VOIDWEAR</span>
             </Link>
           </div>
           
           {/* Center Nav Links */}
           <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2 gap-[50px] text-[13px] tracking-[0.15em] font-semibold text-white/70">
             {navLinks.map((link) => {
               const isActive = link.path === location.pathname || (link.path === "/" && location.pathname === "/"); 
               return (
                 <Link 
                   key={link.path} 
                   to={link.path} 
                   className={`relative py-2 hover:text-white transition-all duration-300 ${isActive ? "text-white" : ""}`}
                 >
                   <span>{link.name}</span>
                   {isActive && (
                     <motion.div
                       layoutId="navbar-underline"
                       className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#E93A6D] origin-left"
                       initial={{ scaleX: 0 }}
                       animate={{ scaleX: 1 }}
                       transition={{ type: "spring", stiffness: 300, damping: 30 }}
                     />
                   )}
                 </Link>
               )
             })}
           </div>

           {/* Right Contact Us & Bag */}
           <div className="flex items-center gap-4 lg:gap-8">
             <Link to="/contact" className="hidden sm:block">
               <button className="px-6 lg:px-8 py-2.5 lg:py-3 bg-gradient-to-r from-[#e83b5e] to-[#d6284f] rounded-[8px] text-white font-semibold tracking-wider text-[12px] lg:text-[13px] hover:opacity-90 shadow-[0_0_20px_rgba(232,59,94,0.3)] transition-all">
                 CONTACT US
               </button>
             </Link>
             
             <div className="relative w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
               <ShoppingBag className="w-5 h-5 text-white" strokeWidth={1.5} />
               <span className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#E93A6D] rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md">
                 2
               </span>
             </div>
           </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col pt-[100px] px-8 lg:hidden"
          >
            {/* Close Button manually inside overlay just in case */}
            <button 
              className="absolute top-6 left-6 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="flex flex-col gap-6 w-full">
              {navLinks.map(link => (
                <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="text-2xl tracking-[0.2em] font-semibold text-white/70 hover:text-white transition-colors uppercase border-b border-white/5 pb-4">{link.name}</Link>
              ))}
              <Link to="/contact" onClick={() => setIsOpen(false)} className="w-full mt-4">
                <button 
                  className="w-full py-4 bg-gradient-to-r from-[#e83b5e] to-[#d6284f] rounded-lg text-white font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(233,58,109,0.3)]"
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

