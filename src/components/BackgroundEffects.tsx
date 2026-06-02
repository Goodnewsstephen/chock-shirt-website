import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Dark Base */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      {/* Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Abstract Gradient Glows */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#E93A6D]/10 blur-[120px] mix-blend-screen"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] rounded-full bg-[#C32B53]/10 blur-[150px] mix-blend-screen"
      />

      {/* Mouse Follow Glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-[#E93A6D]/5 blur-[100px] mix-blend-screen pointer-events-none"
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20, mass: 0.5 }}
      />
    </div>
  );
}
