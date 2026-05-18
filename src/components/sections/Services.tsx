/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import * as Icons from "lucide-react";

export default function Services() {
  const { services } = PORTFOLIO_DATA;

  return (
    <section id="services" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-[#6366F1] font-mono text-xs tracking-widest uppercase mb-4"
          >
            Engineering Deliverables
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter text-white"
          >
            CORE <span className="text-[#6366F1] drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">SERVICES.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = (Icons as any)[service.icon] || Icons.Zap;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark border border-white/5 p-8 rounded-3xl group hover:border-[#6366F1]/30 transition-all flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-[#6366F1]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative">
                   <div className="absolute inset-0 bg-[#6366F1]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                   <Icon className="text-[#6366F1] w-8 h-8 relative z-10" />
                </div>
                <h3 className="text-xl font-black mb-4 tracking-tight text-white group-hover:text-[#6366F1] transition-colors">{service.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed font-medium">
                  {service.description}
                </p>
                
                {/* HUD Footer decorative line */}
                <div className="mt-8 pt-4 border-t border-white/5 w-full flex justify-center gap-1">
                   <div className="w-10 h-1 bg-white/5 rounded-full" />
                   <div className="w-2 h-1 bg-[#6366F1]/40 rounded-full group-hover:w-6 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
