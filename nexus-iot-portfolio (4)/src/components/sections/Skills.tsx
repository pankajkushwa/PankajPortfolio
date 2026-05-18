/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import { Cpu, Terminal, Wifi, Compass, Settings, Zap, Database, Layers, Binary, Shield, Code2, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

const ICON_MAP: Record<string, any> = {
  "Firmware & OS": Terminal,
  "Hardware Design": Cpu,
  "AI & Software": Code2,
  "Robotics & Control": Workflow,
};

const COLOR_MAP: Record<string, { primary: string; secondary: string }> = {
  "Firmware & OS": { primary: "#6366F1", secondary: "#818CF8" },
  "Hardware Design": { primary: "#06B6D4", secondary: "#22D3EE" },
  "AI & Software": { primary: "#8B5CF6", secondary: "#A78BFA" },
  "Robotics & Control": { primary: "#F59E0B", secondary: "#FBBF24" },
};

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <Reveal delay={0.2}>
            <div className="text-[#6366F1] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
              Technical Capability Matrix
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-white uppercase italic">
              ENGINEERING <span className="text-[#6366F1] drop-shadow-[0_0_15px_rgba(99,102,241,0.3)] not-italic underline decoration-white/10 underline-offset-8">STACK.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="w-20 h-1 bg-[#6366F1] mx-auto rounded-full" />
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {skills.map((skillGroup, idx) => {
            const Icon = ICON_MAP[skillGroup.category] || Zap;
            const colors = COLOR_MAP[skillGroup.category] || { primary: "#6366F1", secondary: "#818CF8" };

            return (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Window Frame Design */}
                <div className="glass-dark rounded-3xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 group-hover:border-white/20 group-hover:shadow-[0_0_50px_rgba(0,0,0,0.3)]">
                  
                  {/* Window Title Bar */}
                  <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                      </div>
                      <div className="h-4 w-[1px] bg-white/10 mx-2" />
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em]">
                        Module::{skillGroup.category.replace(/\s+/g, '_')}
                      </span>
                    </div>
                    <Terminal size={12} className="text-white/20" />
                  </div>

                  {/* Window Content */}
                  <div className="p-8 relative">
                    {/* Background Accent Glow */}
                    <div 
                      className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                      style={{ backgroundColor: colors.primary }}
                    />

                    <div className="flex items-start gap-6 mb-10">
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center relative group-hover:scale-110 transition-transform duration-500"
                        style={{ background: `linear-gradient(135deg, ${colors.primary}20, ${colors.primary}10)` }}
                      >
                         <Icon className="w-8 h-8 relative z-10" style={{ color: colors.primary }} />
                         <motion.div 
                            className="absolute inset-0 rounded-2xl opacity-50"
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            style={{ border: `1px solid ${colors.primary}40` }}
                         />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-black text-white leading-tight mb-1 group-hover:translate-x-1 transition-transform">{skillGroup.category}</h3>
                        <div className="flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.primary }} />
                           <span className="text-[10px] font-mono text-white/50 tracking-wider">SYSTEM_ACTIVE</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                      {skillGroup.items.map((item, itemIdx) => (
                        <motion.div 
                          key={itemIdx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + (itemIdx * 0.05) }}
                          className="flex items-center gap-3 group/item cursor-default"
                        >
                          <div className="relative flex items-center justify-center">
                            <Binary size={10} className="text-white/10 group-hover/item:text-white/40 transition-colors" />
                            <div 
                              className="absolute w-1 h-1 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity" 
                              style={{ backgroundColor: colors.primary }}
                            />
                          </div>
                          <span className="text-xs font-mono text-white/60 group-hover/item:text-white group-hover/item:translate-x-1 transition-all">
                            {item}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Dashboard Metrics */}
                    <div className="mt-12 pt-8 border-t border-white/5 space-y-6">
                       <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <div className="flex justify-between items-end">
                              <span className="text-[9px] font-mono text-white/30 tracking-widest uppercase">Stability</span>
                              <span className="text-xs font-mono text-white font-bold">{85 + idx * 3}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${85 + idx * 3}%` }}
                                transition={{ duration: 1.5, ease: "circOut" }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: colors.primary }}
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex justify-between items-end">
                              <span className="text-[9px] font-mono text-white/30 tracking-widest uppercase">Efficiency</span>
                              <span className="text-xs font-mono text-white font-bold">{92 - idx * 2}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${92 - idx * 2}%` }}
                                transition={{ duration: 1.5, ease: "circOut" }}
                                className="h-full rounded-full opacity-60"
                                style={{ backgroundColor: colors.secondary }}
                              />
                            </div>
                          </div>
                       </div>

                       <div className="flex items-center justify-between text-[8px] font-mono text-white/20 uppercase tracking-[0.3em]">
                          <span>Ref::0x{idx}F{idx}A</span>
                          <span>Last_Sync::{new Date().toLocaleDateString('en-GB')}</span>
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
