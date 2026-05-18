/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import { cn } from "@/lib/utils";

export default function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-32 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-[#6366F1] font-mono text-xs tracking-widest uppercase mb-4"
          >
            Operational History
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter text-white"
          >
            SYSTEM <span className="text-[#6366F1] drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">LOGS.</span>
          </motion.h2>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:left-1/2">
          {experience.map((item, idx) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={cn(
                "relative mb-16 md:w-1/2",
                idx % 2 === 0 ? "md:pr-12 md:text-right md:ml-auto md:left-[-100%]" : "md:pl-12"
              )}
            >
              {/* Timeline Dot */}
              <div className={cn(
                "absolute top-2 w-3 h-3 rounded-full bg-[#6366F1] glow-blue z-20",
                idx % 2 === 0 ? "md:right-[-6.5px] -left-[6.5px]" : "-left-[6.5px]"
              )} />
              
              <div className="glass-dark border border-white/10 p-8 rounded-3xl group hover:border-[#6366F1]/50 transition-all">
                <div className="text-[10px] font-mono text-[#6366F1] uppercase tracking-widest mb-2 font-bold">{item.period}</div>
                <h3 className="text-2xl font-black mb-1 text-white">{item.role}</h3>
                <div className="text-[#06B6D4] font-bold text-sm mb-4">{item.company}</div>
                <p className="text-white/70 text-sm leading-relaxed">{item.description}</p>
                
                {/* Decoration */}
                <div className={cn(
                  "mt-6 pt-4 border-t border-white/5 flex gap-2",
                  idx % 2 === 0 ? "md:justify-end" : "justify-start"
                )}>
                   <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                   <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                   <div className="w-8 h-1.5 rounded-full bg-white/10" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
