/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import { ArrowRight } from "lucide-react";
import CodeVisualizer from "@/components/animations/CodeVisualizer";
import { Reveal } from "@/components/animations/Reveal";

export default function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Interactive Hardware Visual Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square glass-dark rounded-[3rem] border border-white/10 p-1 relative overflow-hidden shadow-[0_0_80px_rgba(99,102,241,0.15)]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1]/20 via-transparent to-[#06B6D4]/20" />
              
              <div className="h-full w-full rounded-[2.8rem] bg-black/40 border border-white/5 relative overflow-hidden">
                 <CodeVisualizer />
              </div>
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-[#6366F1]/10 rounded-3xl -z-10 animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 border border-[#06B6D4]/10 rounded-full -z-10 animate-pulse" />
          </motion.div>

          {/* Right: Content */}
          <div className="space-y-12">
            <div>
              <Reveal delay={0.2}>
                <div className="text-[#6366F1] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
                  Executive Summary
                </div>
              </Reveal>
              <Reveal delay={0.3} direction="right">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-white leading-tight uppercase">
                  THE ENGINEERING <span className="text-[#6366F1] drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">VISION.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.4}>
                <p className="text-white/80 text-lg leading-relaxed font-bold border-l-2 border-[#6366F1]/30 pl-6 py-2">
                  {about.description}
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {about.stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={0.5 + (idx * 0.1)}>
                  <div className="space-y-2 p-6 glass-dark border border-white/10 rounded-2xl group hover:border-[#6366F1]/50 transition-all cursor-default">
                    <div className="text-3xl font-black text-white group-hover:text-[#6366F1] transition-colors group-hover:scale-105 origin-left duration-300">{stat.value}</div>
                    <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">{stat.label}</div>
                    <div className="w-12 h-1 bg-white/10 rounded-full group-hover:bg-[#6366F1] transition-all group-hover:w-full duration-500" />
                  </div>
                </Reveal>
              ))}
            </div>
            
            <div className="pt-6">
               <Reveal delay={0.7}>
                 <motion.div
                   whileHover={{ x: 10 }}
                   className="flex items-center gap-3 text-sm font-black text-[#6366F1] cursor-pointer tracking-widest group"
                 >
                   <span className="group-hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">INITIALIZE DEEP DIVE</span>
                   <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                 </motion.div>
               </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
