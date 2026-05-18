import { useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

export default function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);

  const springConfig = { stiffness: 200, damping: 25 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") !== null ||
        target.closest("a") !== null ||
        window.getComputedStyle(target).cursor === "pointer"
      );
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[800px] h-[800px] bg-[#6366F1]/5 rounded-full blur-[120px]"
          style={{
            x: cursorX,
            y: cursorY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      </div>

      {/* Main Cursor Unit */}
      <div className="fixed inset-0 z-[10000] pointer-events-none">
        
        {/* Connection Trace */}
        <motion.div 
          className="absolute w-[1px] bg-gradient-to-t from-[#6366F1]/20 to-transparent"
          style={{
            x: cursorX,
            y: 0,
            height: cursorY,
            opacity: isHovering ? 0.4 : 0.1
          }}
        />

        {/* Outer Reactive Ring */}
        <motion.div
          className="absolute w-12 h-12 border border-[#6366F1]/30 rounded-full flex items-center justify-center -ml-6 -mt-6"
          animate={{
            scale: isHovering ? 1.5 : 1,
            rotate: isHovering ? 180 : 0,
            borderColor: isHovering ? "rgba(6, 182, 212, 0.6)" : "rgba(99, 102, 241, 0.3)",
          }}
          style={{ x: cursorX, y: cursorY }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Compass-style ticks */}
          {[0, 90, 180, 270].map((angle) => (
            <div 
              key={angle}
              className="absolute w-1.5 h-[1px] bg-current"
              style={{ 
                transform: `rotate(${angle}deg) translateY(-18px)`,
                color: isHovering ? "#06B6D4" : "#6366F1"
              }} 
            />
          ))}
          
          {/* Scanning sweep */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-t border-cyan-500/20 rounded-full"
          />
        </motion.div>

        {/* Precision Crosshair */}
        <motion.div
          className="absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center"
          animate={{ scale: isHovering ? 0.8 : 1 }}
          style={{ x: mouseX, y: mouseY }}
        >
          <div className="absolute w-full h-[1px] bg-white/20" />
          <div className="absolute h-full w-[1px] bg-white/20" />
          
          {/* Corner highlights */}
          <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-[#6366F1]" />
          <div className="absolute top-0 right-0 w-1 h-1 border-t border-r border-[#6366F1]" />
          <div className="absolute bottom-0 left-0 w-1 h-1 border-b border-l border-[#6366F1]" />
          <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-[#6366F1]" />
        </motion.div>

        {/* Center Target Dot */}
        <motion.div
          className="absolute w-1 h-1 bg-white rounded-full -ml-0.5 -mt-0.5 shadow-[0_0_10px_white]"
          style={{ x: mouseX, y: mouseY }}
          animate={{
            backgroundColor: isHovering ? "#06B6D4" : "#FFFFFF",
            boxShadow: isHovering ? "0 0 15px #06B6D4" : "0 0 10px white"
          }}
        />
      </div>
    </>
  );
}
