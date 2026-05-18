/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_LINKS } from "@/constants";
import { Button } from "@/components/ui/button";
import { Menu, X, Cpu, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/animations/Magnetic";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6",
        isScrolled ? "py-4" : "py-8"
      )}
    >
      <div 
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500",
          isScrolled 
            ? "glass-dark border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]" 
            : "bg-transparent border-transparent"
        )}
      >
        {/* Logo & ID Section */}
        <Magnetic>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="relative">
              <motion.div 
                animate={{ 
                  rotate: [0, 90, 180, 270, 360],
                }}
                transition={{ 
                  duration: 20, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
                className="w-12 h-12 bg-[#6366F1] rounded-xl flex items-center justify-center glow-blue group-hover:scale-110 transition-transform relative z-10 overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Circuit-like internal lines */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-1/2 w-[1px] h-full bg-black" />
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black" />
                  </div>
                  <span className="text-black font-black text-xl z-10 font-mono">PK</span>
                </div>
              </motion.div>
              <div className="absolute inset-0 bg-[#6366F1]/40 rounded-xl blur-lg animate-pulse -z-0" />
              
              {/* Spinning orbital ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 border border-[#6366F1]/30 rounded-xl border-dashed pointer-events-none"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none transition-all duration-300 text-white group-hover:text-white group-hover:drop-shadow-[0_0_8px_#6366F1]">
                Pankaj Kushwaha<span className="text-[#6366F1]">.</span>
              </span>
              <span className="text-[10px] font-mono text-[#6366F1]/60 tracking-[0.3em] uppercase font-bold">Embedded Architect</span>
            </div>
          </div>
        </Magnetic>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5 ml-auto mr-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all font-mono"
            >
              {link.name}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-foreground w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 p-8 glass-dark border-white/10 rounded-3xl md:hidden flex flex-col gap-6 shadow-2xl z-50 overflow-hidden"
          >
            <div className="space-y-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-bold tracking-tight text-white/40 hover:text-[#6366F1] transition-colors block"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
