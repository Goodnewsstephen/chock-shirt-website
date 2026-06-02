import { motion, AnimatePresence } from "motion/react";
import { Plus, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";
import hoodieImage from "../assets/images/purple_hoodie_mockup_1779927250287.png";

const COLORS = [
  { id: 'black', hex: '#000000', filter: 'grayscale(1) brightness(0.12) contrast(1.4)' },
  { id: 'orange', hex: '#FF6B00', filter: 'hue-rotate(130deg) saturate(1.8) brightness(1.3)' },
  { id: 'white', hex: '#FFFFFF', filter: 'grayscale(1) brightness(2.8) contrast(0.9)' },
  { id: 'blue', hex: '#0066FF', filter: 'hue-rotate(-50deg) saturate(1.5) brightness(1.1)' },
  { id: 'purple', hex: '#E93A6D', filter: 'hue-rotate(0deg) saturate(1.1)' },
];

export function Hero() {
  const customEasing = [0.16, 1, 0.3, 1];
  const [currentColorIndex, setCurrentColorIndex] = useState(0);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  const currentColor = COLORS[currentColorIndex];

  const handlePrev = () => {
    setCurrentColorIndex((prev) => (prev === 0 ? COLORS.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setCurrentColorIndex((prev) => (prev === COLORS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505] pt-16">
      {/* Center Content (Text, Buttons, Colors) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex flex-col items-center justify-center z-20 pointer-events-none px-4">
        <h1 className="font-orbitron font-bold text-[clamp(2.8rem,11vw,7.5rem)] tracking-[0.03em] md:tracking-[0.08em] leading-[0.85] md:leading-[0.9] text-white uppercase text-center drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] whitespace-nowrap">
          {"STYLE".split("").map((char, index) => (
            <motion.span
              key={`style-${index}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 + index * 0.05 }}
              className="inline-block relative"
            >
              {char}
            </motion.span>
          ))}
        </h1>
        <h1 className="font-orbitron font-bold text-[clamp(2.8rem,11vw,7.5rem)] tracking-[0.03em] md:tracking-[0.08em] leading-[0.85] md:leading-[0.9] text-white uppercase text-center drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] whitespace-nowrap mb-1">
          {"SHIRTS".split("").map((char, index) => (
            <motion.span
              key={`shirt-${index}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 + index * 0.05 }}
              className="inline-block relative"
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: customEasing, delay: 0.8 }}
          className="text-white/80 font-light text-xs sm:text-sm md:text-base tracking-[0.05em] text-center max-w-[280px] sm:max-w-md mt-2 md:mt-3 px-4 drop-shadow-md"
        >
          Elevate your everyday style with premium polos made to stand out.
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: customEasing, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center w-full max-w-[180px] sm:max-w-none gap-4 sm:gap-5 mt-3 md:mt-4 pointer-events-auto"
        >
          <button className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-3.5 bg-[#E93A6D] text-white font-semibold uppercase tracking-[0.1em] text-[9px] md:text-xs hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(233,58,109,0.6)] hover:bg-[#C32B53] transition-all duration-300 shadow-[0_0_10px_rgba(233,58,109,0.3)]">
            Shop Collection
          </button>
          <button className="hidden sm:block w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white text-white font-semibold uppercase tracking-widest text-[11px] md:text-xs hover:bg-white/10 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300">
            Start Custom Order
          </button>
        </motion.div>

        {/* Color Indicators inserted over/near the image */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: customEasing, delay: 1.1 }}
          className="flex items-center justify-center gap-4 md:gap-6 mt-4 md:mt-5 pointer-events-auto"
        >
          {COLORS.map((color, index) => (
            <button
              key={color.id}
              onClick={() => setCurrentColorIndex(index)}
              className={`w-4 h-4 md:w-5 md:h-5 rounded-full transition-all duration-300 ${
                index === currentColorIndex 
                  ? "scale-125 border-2 border-[#E93A6D] shadow-[0_0_15px_rgba(233,58,109,0.8)]" 
                  : "border border-white/30 opacity-50 hover:opacity-100 hover:scale-110"
              }`}
              style={{ backgroundColor: color.hex }}
              aria-label={`Select ${color.id} color`}
            />
          ))}
        </motion.div>
      </div>

      {/* Main Image Layer & Controls */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10 w-full max-w-[800px] flex flex-col items-center px-0 md:px-4 mt-4 md:mt-12 lg:mt-16"
      >
        <div className="relative w-full max-w-[320px] sm:max-w-[480px] md:max-w-[560px] lg:max-w-[700px] flex items-center justify-center">
          
          {/* Arrow Left */}
          <button 
            onClick={handlePrev}
            className="absolute left-2 md:-left-[51px] z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:border-[#E93A6D] hover:shadow-[0_0_15px_rgba(233,58,109,0.6)] transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:text-white transition-colors" />
          </button>

          {/* Slider Image Container */}
          <div className="relative w-full h-[380px] sm:h-[500px] md:h-[650px] lg:h-[750px] flex items-center justify-center pointer-events-none overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.img 
                key={currentColor.id}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  x: 0, 
                  scale: 1.25,
                  y: [0, -8, 0],
                  filter: [
                    `drop-shadow(0px 0px 30px ${currentColor.hex}60) ${currentColor.filter}`,
                    `drop-shadow(0px 0px 50px ${currentColor.hex}99) ${currentColor.filter}`,
                    `drop-shadow(0px 0px 30px ${currentColor.hex}60) ${currentColor.filter}`
                  ]
                }}
                exit={{ opacity: 0, x: -20, scale: 0.95, filter: `drop-shadow(0px 0px 0px ${currentColor.hex}00) ${currentColor.filter}` }}
                transition={{ 
                  opacity: { duration: 0.4 },
                  x: { duration: 0.4, ease: "easeOut" },
                  scale: { duration: 0.4 },
                  y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                  filter: { repeat: Infinity, duration: 6, ease: "easeInOut" }
                }}
                src={hoodieImage} 
                alt={`Futuristic ${currentColor.id} Hoodie`} 
                className="absolute inset-0 object-cover object-center w-full h-full pointer-events-auto"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>

          {/* Arrow Right */}
          <button 
            onClick={handleNext}
            className="absolute right-2 md:-right-[51px] z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:border-[#E93A6D] hover:shadow-[0_0_15px_rgba(233,58,109,0.6)] transition-all duration-300 group"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:text-white transition-colors" />
          </button>
        </div>
      </motion.div>

      {/* Left side horizontal line decorations */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: customEasing, delay: 0.8 }}
        className="absolute left-6 md:left-[60px] top-1/2 -translate-y-1/2 flex-col gap-2 hidden md:flex z-30"
      >
        <div className="h-[1px] w-8 bg-white" />
        <div className="h-[1px] w-3 bg-[#8A8A8A]" />
        <div className="h-[1px] w-5 bg-[#8A8A8A]" />
        <div className="h-[1px] w-2 bg-[#8A8A8A]" />
      </motion.div>

      {/* Left bottom Thumbnail */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: customEasing, delay: 0.6 }}
        className="absolute left-6 md:left-[60px] bottom-[40px] md:bottom-[60px] z-30 hidden lg:block group cursor-pointer"
        onClick={() => setIsPreviewModalOpen(true)}
      >
        <div className="relative w-[100px] h-[130px] rounded-[20px] border border-white/20 bg-black/40 overflow-hidden backdrop-blur-md p-1.5 shadow-[0_0_20px_rgba(233,58,109,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:border-white/40 group-hover:shadow-[0_0_30px_rgba(233,58,109,0.5)]">
          <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#0B0014] relative">
            <motion.img 
              src={hoodieImage} 
              alt="Thumbnail" 
              className="absolute top-0 left-0 w-full h-full object-cover scale-[1.8] object-[center_20%] group-hover:scale-[2]"
              animate={{ filter: currentColor.filter }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-9 h-9 bg-white rounded-full flex items-center justify-center text-black z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.8)] transition-shadow duration-300" style={{ right: '-5px', bottom: '-5px' }}>
            <Plus className="w-5 h-5 text-black" strokeWidth={3} />
          </div>
        </div>
      </motion.div>

      {/* Right vertical text */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute right-6 md:right-8 top-1/2 -translate-y-1/2 hidden lg:flex items-center z-30"
      >
        <span className="[writing-mode:vertical-rl] tracking-[0.4em] font-mono text-[11px] text-[#8A8A8A] uppercase font-medium hover:text-white hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] transition-all duration-300 cursor-default">
          New Limited Collection
        </span>
      </motion.div>

      {/* Bottom pagination */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: customEasing, delay: 0.9 }}
        className="absolute right-6 md:right-[60px] bottom-[40px] md:bottom-[60px] z-30 hidden lg:flex items-center gap-6 text-[12px] font-mono font-bold hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all duration-300"
      >
        <div className="flex gap-3 items-center">
          {COLORS.map((_, index) => (
            <button
              key={`dot-${index}`}
              onClick={() => setCurrentColorIndex(index)}
              className={`rounded-full transition-all duration-500 ease-out ${
                index === currentColorIndex
                  ? "w-8 h-1.5 bg-[#E93A6D] shadow-[0_0_10px_rgba(233,58,109,0.8)]"
                  : "w-1.5 h-1.5 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Preview Modal */}
      <AnimatePresence>
        {isPreviewModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center px-4"
            onClick={() => setIsPreviewModalOpen(false)}
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsPreviewModalOpen(false)}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white transition-colors z-50"
            >
               <X className="w-8 h-8 md:w-10 md:h-10" />
            </button>

            {/* Main Modal Content */}
            <div 
              className="relative w-full max-w-[800px] aspect-square md:aspect-video flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Arrow Left */}
              <button 
                onClick={handlePrev}
                className="absolute left-0 md:-left-12 z-30 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/80 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:border-[#E93A6D] hover:shadow-[0_0_15px_rgba(233,58,109,0.6)] transition-all duration-300 group"
              >
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 group-hover:text-white transition-colors" />
              </button>

              <div className="relative w-full h-[60vh] md:h-[80vh]">
                <AnimatePresence mode="popLayout">
                  <motion.img 
                    key={`modal-${currentColor.id}`}
                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0,
                      scale: 1,
                      filter: `drop-shadow(0px 0px 60px ${currentColor.hex}60) ${currentColor.filter}`
                    }}
                    exit={{ opacity: 0, x: -20, scale: 0.9, filter: `drop-shadow(0px 0px 0px ${currentColor.hex}00) ${currentColor.filter}` }}
                    transition={{ duration: 0.4 }}
                    src={hoodieImage} 
                    alt={`Futuristic ${currentColor.id} Hoodie Large`} 
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
              </div>

              {/* Arrow Right */}
              <button 
                onClick={handleNext}
                className="absolute right-0 md:-right-12 z-30 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/80 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:border-[#E93A6D] hover:shadow-[0_0_15px_rgba(233,58,109,0.6)] transition-all duration-300 group"
              >
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8 group-hover:text-white transition-colors" />
              </button>
            </div>
            
            {/* Color indicators in modal */}
            <div 
              className="absolute bottom-10 md:bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6 md:gap-8 z-50"
              onClick={(e) => e.stopPropagation()}
            >
               {COLORS.map((color, index) => (
                 <button
                   key={`modal-color-${color.id}`}
                   onClick={() => setCurrentColorIndex(index)}
                   className={`w-6 h-6 md:w-8 md:h-8 rounded-full transition-all duration-300 ${
                     index === currentColorIndex 
                       ? "scale-125 border-2 border-[#E93A6D] shadow-[0_0_20px_rgba(233,58,109,0.8)]" 
                       : "border border-white/30 opacity-50 hover:opacity-100 hover:scale-110"
                   }`}
                   style={{ backgroundColor: color.hex }}
                 />
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
