import { useEffect, useRef } from "react";

export default function GridBackground() {
  return (
    <div className="fixed inset-0 z-[-2] pointer-events-none overflow-hidden">
      {/* Base Dark Overlay */}
      <div className="absolute inset-0 bg-[#020617]" />
      
      {/* Technical Grid - Very subtle */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Circular Gradient depth - softer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_95%)]" />
      
      {/* Glowing Orbs - moved slightly for composition */}
      <div className="absolute top-[5%] right-[-10%] w-[600px] h-[600px] bg-[#6366F1]/5 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-[10%] left-[-15%] w-[700px] h-[700px] bg-[#06B6D4]/5 rounded-full blur-[180px] animate-pulse delay-1000" />
    </div>
  );
}
