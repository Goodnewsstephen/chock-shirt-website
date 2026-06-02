import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Truck, RotateCcw, Box, Star, ArrowRight, ShoppingBag, Check, Leaf } from "lucide-react";
import { useState } from "react";
import hoodieImage from "../assets/images/purple_hoodie_mockup_1779927250287.png";

const COLORS = [
  { id: 'Burnt Orange', hex: '#d95a2b', filter: 'hue-rotate(130deg) saturate(1.8) brightness(1.3)' },
  { id: 'White', hex: '#f0f0f0', filter: 'grayscale(1) brightness(2.8) contrast(0.9)' },
  { id: 'Navy Blue', hex: '#1e3a5f', filter: 'hue-rotate(-50deg) saturate(1.5) brightness(0.8)' },
  { id: 'Maroon', hex: '#6b2d35', filter: 'hue-rotate(0deg) saturate(1.1) brightness(0.7)' },
  { id: 'Dark Green', hex: '#213f32', filter: 'hue-rotate(-120deg) saturate(1) brightness(0.8)' },
];

export function Hero() {
  const [currentColorIndex, setCurrentColorIndex] = useState(0);

  const currentColor = COLORS[currentColorIndex];

  const handlePrev = () => {
    setCurrentColorIndex((prev) => (prev === 0 ? COLORS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentColorIndex((prev) => (prev === COLORS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative h-[100vh] min-h-[700px] w-full flex flex-col items-center justify-center pt-[80px] lg:pt-[100px] overflow-hidden bg-[#0d0d0d]">
      
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] rounded-full blur-[100px] md:blur-[120px] opacity-[0.15] pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: currentColor.hex }}
      />

      <div className="relative z-10 w-full max-w-[1440px] px-6 md:px-8 lg:px-[60px] mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-8 items-center h-full pb-[40px] pt-[20px] md:pt-0">
        
        {/* LEFT COLUMN - Features & Rating */}
        <div className="hidden lg:flex flex-col col-span-3 h-full justify-center pt-10 gap-16 pl-2">
          
          {/* Features List */}
          <div className="flex flex-col w-full max-w-[220px]">
            <div className="flex items-center gap-4 py-5 px-5 rounded-[16px] border border-white/5 bg-white/[0.02] backdrop-blur-sm shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
              <Truck className="w-6 h-6 text-[#d95a2b] shrink-0" strokeWidth={1.8} />
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-white uppercase tracking-wide">Free Shipping</span>
                <span className="text-[11px] text-gray-400 mt-0.5">On all orders</span>
              </div>
            </div>
            
            <div className="h-3 w-px bg-white/10 ml-[36px]" />
            
            <div className="flex items-center gap-4 py-5 px-5 rounded-[16px] border border-white/5 bg-white/[0.02] backdrop-blur-sm shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
              <RotateCcw className="w-6 h-6 text-[#d95a2b] shrink-0" strokeWidth={1.8} />
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-white uppercase tracking-wide">30-Day Returns</span>
                <span className="text-[11px] text-gray-400 mt-0.5">No questions asked</span>
              </div>
            </div>
            
            <div className="h-3 w-px bg-white/10 ml-[36px]" />
            
            <div className="flex items-center gap-4 py-5 px-5 rounded-[16px] border border-white/5 bg-white/[0.02] backdrop-blur-sm shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
              <Box className="w-6 h-6 text-[#d95a2b] shrink-0" strokeWidth={1.8} />
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-white uppercase tracking-wide">Premium Cotton</span>
                <span className="text-[11px] text-gray-400 mt-0.5">Superior comfort</span>
              </div>
            </div>
          </div>

          {/* Rating Card */}
          <div className="w-[220px] bg-[#0d0d0d] border border-white/10 rounded-[24px] p-6 flex flex-col items-start shadow-[0_0_40px_rgba(0,0,0,0.5)] shrink-0">
            <div className="flex items-center gap-2 bg-[#4d2511] text-[#ffc199] text-[10px] font-bold uppercase px-3 py-1.5 rounded-full tracking-wider mb-4">
               <span className="text-white text-[10px]">🔥</span> BEST SELLER
            </div>
            <div className="flex items-center gap-2 mb-5 text-white text-[16px] font-semibold">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <Star key={i} className={`w-[14px] h-[14px] ${i === 4 ? 'text-white/20' : 'text-[#ff6b00] fill-[#ff6b00]'}`} />
                ))}
              </div>
              <span className="ml-1">4.9</span>
            </div>
            <div className="flex flex-col mb-4">
              <span className="text-[32px] font-bold text-white leading-none tracking-tight">2,400+</span>
              <span className="text-[13px] text-gray-400 mt-2">Happy Customers</span>
            </div>
            
            {/* Avatars */}
            <div className="flex items-center mt-2">
               <div className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-gray-600 relative z-30 flex items-center justify-center overflow-hidden">
                 <img src="https://i.pravatar.cc/100?img=1" alt="avatar" className="w-full h-full object-cover" />
               </div>
               <div className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-gray-500 relative -ml-3 z-20 flex items-center justify-center overflow-hidden">
                 <img src="https://i.pravatar.cc/100?img=2" alt="avatar" className="w-full h-full object-cover" />
               </div>
               <div className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-gray-400 relative -ml-3 z-10 flex items-center justify-center overflow-hidden">
                 <img src="https://i.pravatar.cc/100?img=3" alt="avatar" className="w-full h-full object-cover" />
               </div>
               <div className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-[#E93A6D] text-white text-[10px] font-bold relative -ml-3 z-0 flex items-center justify-center shadow-md">
                 +120
               </div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN - Image & Colors */}
        <div className="hidden md:flex flex-1 lg:col-span-5 flex-col items-center justify-center relative h-full w-full max-h-[50vh] lg:max-h-full">
          {/* Main Product Image Container */}
          <div className="relative w-full h-full max-h-[500px] flex items-center justify-center">
            
            {/* Nav Arrows */}
            <button 
              onClick={handlePrev}
              className="absolute -left-2 lg:-left-6 z-30 w-10 lg:w-12 h-10 lg:h-12 rounded-full bg-[#111] flex items-center justify-center text-white border border-white/10 hover:border-white/30 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
            >
              <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </button>
            
            <motion.img 
              key={currentColor.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                filter: `drop-shadow(0px 30px 40px rgba(0,0,0,0.8)) ${currentColor.filter}`
              }}
              transition={{ duration: 0.5 }}
              src={hoodieImage} 
              alt="Style Shirt" 
              className="absolute h-auto w-full max-w-[120%] lg:max-w-[140%] object-contain z-20 pointer-events-none"
            />

            <button 
              onClick={handleNext}
              className="absolute -right-2 lg:-right-6 z-30 w-10 lg:w-12 h-10 lg:h-12 rounded-full bg-[#111] flex items-center justify-center text-white border border-white/10 hover:border-white/30 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
            >
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </button>
          </div>

          {/* Color Selector */}
          <div className="mt-6 lg:mt-8 flex flex-col items-center w-full z-30 relative bg-[#111]/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border border-white/10 lg:border-transparent rounded-[20px] p-4 lg:p-0">
            <div className="flex items-center justify-between w-[280px] lg:w-[320px] mb-4">
              <span className="text-[11px] font-bold text-gray-400 tracking-[0.15em] uppercase">AVAILABLE COLORS</span>
              <span className="text-[12px] text-[#d95a2b]">Selected: {currentColor.id}</span>
            </div>
            <div className="flex items-center gap-4">
              {COLORS.map((color, index) => (
                <div 
                  key={color.id}
                  onClick={() => setCurrentColorIndex(index)}
                  className={`relative flex items-center justify-center w-[40px] h-[40px] lg:w-[48px] lg:h-[48px] rounded-full cursor-pointer transition-all ${index === currentColorIndex ? 'border-2 border-white scale-110' : 'border-2 border-transparent opacity-80 hover:opacity-100 hover:scale-105'}`}
                >
                  <div 
                    className="w-[30px] h-[30px] lg:w-[36px] lg:h-[36px] rounded-full flex items-center justify-center shadow-inner"
                    style={{ backgroundColor: color.hex }}
                  >
                     {index === currentColorIndex && (
                       <Check className="w-5 h-5 text-white drop-shadow-md" strokeWidth={3} />
                     )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Info & CTAs */}
        <div className="hidden lg:flex flex-col col-span-4 items-start text-left h-full justify-center pt-10 pl-8">
          
          <div className="flex items-center gap-4 text-[#d95a2b] font-bold text-[12px] tracking-[0.2em] mb-4 uppercase">
            <span className="w-12 h-[2px] bg-[#d95a2b]"></span>
            NEW COLLECTION 2026
            <span className="w-12 h-[2px] bg-[#d95a2b]"></span>
          </div>

          <h1 className="text-[54px] lg:text-[72px] font-bold text-white leading-[0.9] tracking-wide mb-4 uppercase">
            STYLE<br />SHIRTS
          </h1>
          
          <p className="text-[18px] lg:text-[20px] text-gray-400 font-normal leading-snug mb-8">
            Premium polos designed<br /> for comfort and style.
          </p>

          <div className="flex items-center gap-4 text-[13px] text-gray-400 font-medium mb-10 w-full whitespace-nowrap">
            <div className="flex items-center gap-2">
              <Box className="w-4 h-4" />
              <span>Premium Cotton</span>
            </div>
            <div className="w-[1px] h-[16px] bg-gray-600"></div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span>Free Shipping</span>
            </div>
            <div className="w-[1px] h-[16px] bg-gray-600"></div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span>New Collection</span>
            </div>
          </div>

          <button className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#e83b5e] to-[#d6284f] text-white font-bold uppercase tracking-widest text-[14px] rounded-[10px] hover:opacity-90 transition-opacity shadow-[0_4px_30px_rgba(232,59,94,0.3)] mb-6 w-full max-w-[320px]">
            SHOP COLLECTION <ShoppingBag className="w-4 h-4" />
          </button>

          <button className="flex items-center justify-start gap-2 text-white text-[15px] font-semibold hover:text-[#d95a2b] transition-colors mb-12 w-full max-w-[320px]">
            Custom Orders <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-col w-full">
            <span className="text-[11px] font-bold text-gray-500 tracking-[0.1em] uppercase mb-1">FROM</span>
            <div className="text-[40px] font-bold text-white leading-none mb-3 tracking-tight">
              $34.99
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <Star key={i} className={`w-[14px] h-[14px] ${i === 4 ? 'text-[#ff6b00] fill-[#ff6b00] opacity-40' : 'text-[#ff6b00] fill-[#ff6b00]'}`} />
                ))}
              </div>
              <span className="text-white text-[13px] font-bold ml-1">4.9</span>
              <span className="text-gray-500 text-[13px]">(2,400+ reviews)</span>
            </div>
          </div>
        </div>

        {/* TABLET / MOBILE BOTTOM SECTION */}
        <div className="flex lg:hidden flex-col items-center w-full z-20 gap-8">
           <div className="hidden md:grid grid-cols-2 gap-8 w-full mt-4">
              
              {/* Left Features / Rating (Tablet) */}
              <div className="flex flex-col gap-6 pl-4">
                 
                 <div className="flex flex-col">
                    <div className="flex items-center gap-4 py-4 px-4 bg-white/[0.02] border border-white/5 rounded-xl">
                       <Truck className="w-5 h-5 text-[#d95a2b]" />
                       <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-white uppercase">Free Shipping</span>
                          <span className="text-[10px] text-gray-400">On all orders</span>
                       </div>
                    </div>
                    <div className="h-2 w-px bg-white/10 ml-[30px]" />
                    <div className="flex items-center gap-4 py-4 px-4 bg-white/[0.02] border border-white/5 rounded-xl">
                       <RotateCcw className="w-5 h-5 text-[#d95a2b]" />
                       <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-white uppercase">30-Day Returns</span>
                          <span className="text-[10px] text-gray-400">No questions asked</span>
                       </div>
                    </div>
                    <div className="h-2 w-px bg-white/10 ml-[30px]" />
                    <div className="flex items-center gap-4 py-4 px-4 bg-white/[0.02] border border-white/5 rounded-xl">
                       <Box className="w-5 h-5 text-[#d95a2b]" />
                       <div className="flex flex-col">
                          <span className="text-[11px] font-bold text-white uppercase">Premium Cotton</span>
                          <span className="text-[10px] text-gray-400">Superior comfort</span>
                       </div>
                    </div>
                 </div>

                 <div className="bg-[#111] p-5 rounded-[20px] border border-white/10 shadow-xl w-fit">
                    <div className="bg-[#4d2511] text-[#ffc199] text-[9px] font-bold uppercase px-3 py-1 rounded-full w-fit mb-3 flex items-center gap-1">
                       <span className="text-white">🔥</span> BEST SELLER
                    </div>
                    <div className="flex items-center gap-2 mb-4 text-white text-[14px]">
                       <div className="flex items-center gap-0.5">
                          {[1,2,3,4,5].map((_, i) => <Star key={i} className={`w-[12px] h-[12px] ${i===4?'text-white/20':'text-[#ff6b00] fill-[#ff6b00]'}`} />)}
                       </div>
                       <span className="font-semibold">4.9</span>
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[24px] font-bold text-white leading-none">2,400+</span>
                       <span className="text-[11px] text-gray-400 mt-1">Happy Customers</span>
                    </div>
                    <div className="flex items-center mt-3">
                       <div className="w-6 h-6 rounded-full border-2 border-[#111] bg-gray-600 relative z-30 overflow-hidden"><img src="https://i.pravatar.cc/100?img=1" alt="" className="w-full h-full object-cover"/></div>
                       <div className="w-6 h-6 rounded-full border-2 border-[#111] bg-gray-500 relative -ml-2 z-20 overflow-hidden"><img src="https://i.pravatar.cc/100?img=2" alt="" className="w-full h-full object-cover"/></div>
                       <div className="w-6 h-6 rounded-full border-2 border-[#111] bg-gray-400 relative -ml-2 z-10 overflow-hidden"><img src="https://i.pravatar.cc/100?img=3" alt="" className="w-full h-full object-cover"/></div>
                       <div className="w-6 h-6 rounded-full border-2 border-[#111] bg-[#E93A6D] text-white text-[8px] font-bold relative -ml-2 z-0 flex items-center justify-center">+120</div>
                    </div>
                 </div>
              </div>

              {/* Right Info & CTAs (Tablet) */}
              <div className="flex flex-col pl-4">
                 <div className="flex items-center gap-3 text-[#d95a2b] font-bold text-[10px] tracking-[0.2em] mb-3 uppercase">
                   <span className="w-8 h-[2px] bg-[#d95a2b]"></span>
                   NEW COLLECTION 2026
                 </div>
                 <h1 className="text-[48px] font-bold text-white leading-[0.9] tracking-wide mb-3 uppercase">
                   STYLE<br/>SHIRTS
                 </h1>
                 <p className="text-[16px] text-gray-400 font-normal leading-snug mb-5">
                   Premium polos designed<br /> for comfort and style.
                 </p>
                 <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#e83b5e] to-[#d6284f] text-white font-bold uppercase tracking-widest text-[12px] rounded-[8px] hover:opacity-90 shadow-lg w-full max-w-[280px] mb-6">
                   SHOP COLLECTION <ShoppingBag className="w-4 h-4" />
                 </button>
                 <button className="flex items-center justify-start gap-2 text-white text-[13px] font-semibold hover:text-[#d95a2b] transition-colors mb-6 w-full max-w-[280px]">
                   Custom Orders <ArrowRight className="w-4 h-4" />
                 </button>
                 <div className="flex flex-col">
                   <span className="text-[10px] font-bold text-gray-500 uppercase mb-1">FROM</span>
                   <div className="text-[32px] font-bold text-white leading-none mb-2">
                     $34.99
                   </div>
                   <div className="flex items-center gap-2">
                     <div className="flex items-center">
                       {[1,2,3,4,5].map((_, i) => <Star key={i} className={`w-[12px] h-[12px] ${i===4?'text-[#ff6b00] fill-[#ff6b00] opacity-40':'text-[#ff6b00] fill-[#ff6b00]'}`} />)}
                     </div>
                     <span className="text-white text-[12px] font-bold">4.9</span>
                     <span className="text-gray-500 text-[11px]">(2,400+ reviews)</span>
                   </div>
                 </div>
              </div>
           </div>
        </div>

        {/* MOBILE ONLY SECTION ( < md ) */}
        <div className="flex md:hidden flex-col w-full bg-[#151515] border border-white/5 rounded-[24px] p-6 items-center relative z-20 overflow-visible mt-2">
          
          <div className="flex items-center justify-center gap-6 w-full mb-4">
             <div className="h-[2px] w-8 bg-[#d95a2b]"></div>
             <span className="text-[#d95a2b] font-bold text-[10px] tracking-[0.2em] uppercase shrink-0">
               NEW COLLECTION
             </span>
             <div className="h-[2px] w-8 bg-[#d95a2b]"></div>
          </div>

          <h1 className="text-[44px] sm:text-[48px] font-bold text-white leading-none tracking-tight mb-8 uppercase text-center font-sans tracking-tight" style={{ fontFamily: 'Impact, sans-serif, system-ui' }}>
            STYLE SHIRTS
          </h1>

          <div className="flex items-start justify-center gap-2 w-full mb-8 max-w-[280px]">
            <div className="flex flex-col items-center flex-1">
              <Leaf className="w-6 h-6 text-[#d95a2b] mb-3" strokeWidth={1.5} />
              <span className="text-[8px] sm:text-[9px] text-[#cccccc] uppercase text-center tracking-widest leading-[1.6]">PREMIUM<br/>COTTON</span>
            </div>
            <div className="w-[1px] h-[40px] bg-white/10 mt-1" />
            <div className="flex flex-col items-center flex-1">
               <Truck className="w-6 h-6 text-[#d95a2b] mb-3" strokeWidth={1.5} />
               <span className="text-[8px] sm:text-[9px] text-[#cccccc] uppercase text-center tracking-widest leading-[1.6]">FREE<br/>SHIPPING</span>
            </div>
            <div className="w-[1px] h-[40px] bg-white/10 mt-1" />
            <div className="flex flex-col items-center flex-1">
               <Star className="w-6 h-6 text-[#d95a2b] mb-3" strokeWidth={1.5} />
               <span className="text-[8px] sm:text-[9px] text-[#cccccc] uppercase text-center tracking-widest leading-[1.6]">NEW<br/>COLLECTION</span>
            </div>
          </div>

          <p className="text-[14px] text-[#cccccc] font-normal leading-relaxed text-center mb-6 max-w-[260px] tracking-wide">
            Premium polos designed<br />for comfort and style.
          </p>

          <button className="w-full max-w-[320px] py-[18px] bg-gradient-to-r from-[#e83b5e] to-[#d6284f] text-white font-bold uppercase tracking-widest text-[13px] rounded-[6px] hover:opacity-90 shadow-[0_4px_20px_rgba(232,59,94,0.3)] mb-4">
            SHOP COLLECTION
          </button>

          {/* Mobile Image Container */}
          <div className="relative w-full h-[320px] flex items-center justify-center mb-6 overflow-visible">
            <button onClick={handlePrev} className="absolute left-[-10px] sm:left-[0px] z-30 w-12 h-12 rounded-full bg-[#1a1a1a] border border-white/5 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <ChevronLeft className="w-6 h-6 text-gray-400" />
            </button>
            
            <motion.img 
              key={`mobile-${currentColor.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                filter: `drop-shadow(0px 20px 30px rgba(0,0,0,0.8)) ${currentColor.filter}`
              }}
              transition={{ duration: 0.5 }}
              src={hoodieImage} 
              alt="Style Shirt" 
              className="absolute h-auto w-[130%] sm:w-[110%] object-contain z-20 pointer-events-none top-[-20px]"
            />

            <button onClick={handleNext} className="absolute right-[-10px] sm:right-[0px] z-30 w-12 h-12 rounded-full bg-[#1a1a1a] border border-white/5 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <ChevronRight className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <div className="flex flex-col w-full items-center relative z-30 pt-2 pb-4">
            <div className="flex items-center gap-6 w-full mb-8 relative px-4">
              <div className="flex-1 h-[1px] bg-white/10"></div>
              <span className="text-[10px] font-bold text-gray-400 tracking-[0.25em] uppercase shrink-0">CHOOSE COLOR</span>
              <div className="flex-1 h-[1px] bg-white/10"></div>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              {COLORS.map((color, index) => (
                <div 
                  key={color.id}
                  onClick={() => setCurrentColorIndex(index)}
                  className={`relative flex items-center justify-center w-[36px] h-[36px] rounded-full cursor-pointer transition-all ${index === currentColorIndex ? 'border-2 border-white scale-110' : 'border-2 border-transparent opacity-80 hover:opacity-100 hover:scale-105'}`}
                >
                  <div 
                    className="w-[28px] h-[28px] rounded-full shadow-inner"
                    style={{ backgroundColor: color.hex }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}