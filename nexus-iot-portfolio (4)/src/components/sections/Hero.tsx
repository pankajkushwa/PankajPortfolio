/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Terminal, Cpu } from "lucide-react";
import EmbeddedCoreVisual from "@/components/animations/EmbeddedCoreVisual";
import { Reveal } from "@/components/animations/Reveal";
import { Magnetic } from "@/components/animations/Magnetic";

export default function Hero() {
  const { hero } = PORTFOLIO_DATA;

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Status Badge */}
          <Reveal delay={0.2}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#6366F1] text-[10px] font-mono tracking-widest uppercase mb-8">
              <span className="w-1.5 h-1.5 bg-[#6366F1] rounded-full animate-ping" />
              System Status: Fully Operational
            </div>
          </Reveal>

          <Reveal delay={0.3} direction="right">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 text-white uppercase italic">
              EMBEDDED <br />
              <span className="text-[#6366F1] drop-shadow-[0_0_30px_rgba(99,102,241,0.5)] not-italic tracking-[-0.05em]">CORE</span> <br />
              ARCHITECT
            </h1>
          </Reveal>

          <Reveal delay={0.4}>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mb-10 font-medium leading-relaxed">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delay={0.5} distance={20}>
            <div className="flex flex-wrap gap-4 mb-12">
              <Magnetic>
                <Button 
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-[#6366F1] text-white hover:bg-[#6366F1]/90 font-black px-8 py-7 rounded-2xl glow-blue text-lg group transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#6366F1]/20 relative overflow-hidden"
                >
                  <motion.div 
                    className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 skew-x-12"
                  />
                  <span className="relative z-10 flex items-center">
                    {hero.cta}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Magnetic>
              <Magnetic>
                <a 
                  href={hero.resumeUrl} 
                  download="Pankaj_Kushwaha_Resume.pdf"
                  className="inline-block"
                >
                  <Button className="bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#6366F1]/50 text-white font-bold px-8 py-7 rounded-2xl text-lg flex items-center gap-2 transition-all group/resume">
                    <Download size={20} className="group-hover/resume:text-[#6366F1] group-hover/resume:-translate-y-0.5 transition-all" />
                    {hero.secondaryCta}
                  </Button>
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {/* Quick Stats / Indicators */}
          <Reveal delay={0.6}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10">
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">Protocol</div>
                <div className="text-sm font-bold flex items-center gap-2 text-white/90">
                  <Terminal size={14} className="text-[#6366F1]" />
                  IEEE 802.11ax
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">Compiler</div>
                <div className="text-sm font-bold flex items-center gap-2 text-white/90">
                  <Cpu size={14} className="text-[#06B6D4]" />
                  GCC-ARM v12.2
                </div>
              </div>
              <div className="hidden sm:block space-y-1">
                <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">Core Frequency</div>
                <div className="text-sm font-bold flex items-center gap-2 text-white/90">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse shadow-[0_0_8px_#10B981]" />
                  2.4 GHz Stable
                </div>
              </div>
            </div>
          </Reveal>
        </motion.div>

        {/* Right Content - Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center pt-20 lg:pt-0"
        >
          <EmbeddedCoreVisual />
        </motion.div>
      </div>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-[#6366F1]/10 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#06B6D4]/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
}
