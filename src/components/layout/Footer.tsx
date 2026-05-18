/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Cpu, Github, Linkedin, Twitter, Terminal, Mail, Facebook, Instagram, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-6 border-t border-white/5 relative bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-[#6366F1] rounded-2xl flex items-center justify-center glow-blue transition-transform relative z-10 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-1/2 w-[1px] h-full bg-black" />
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black" />
                </div>
                <span className="text-black font-black text-xl z-10">PK</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter leading-none text-white">Pankaj Kushwaha<span className="text-[#6366F1]">.</span></span>
                <span className="text-[10px] font-mono text-[#6366F1]/60 tracking-[0.3em] uppercase font-bold">Embedded Architect</span>
              </div>
            </div>
            <p className="text-white/60 text-sm max-w-sm font-medium leading-relaxed">
              Designing the future of hardware-software integration with precise firmware, advanced PCB design, and intelligent AI-powered embedded solutions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">System_Nodes</div>
            <div className="flex flex-col gap-3">
              {['Home', 'About', 'Projects', 'Hardware', 'Experience'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-bold text-white/70 hover:text-[#6366F1] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">Connectivity</div>
            <div className="flex flex-wrap gap-4">
              {[
                { Icon: Linkedin, url: 'https://www.linkedin.com/in/pankaj-kushwaha-700525154/' },
                { Icon: Instagram, url: 'https://instagram.com/mr__pankaj__kush' },
                { Icon: Github, url: 'https://github.com/pankajkushwa' },
                { Icon: Twitter, url: 'https://twitter.com/PankajKush84591' },
                { Icon: Mail, url: 'mailto:pankajkushwaha469.pk@gmail.com' },
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[#6366F1]/10 hover:border-[#6366F1]/30 transition-all text-white/60 hover:text-[#6366F1]"
                >
                  <item.Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex justify-center items-center">
          <Reveal delay={0.2} width="100%">
            <div className="text-[10px] font-mono text-white/40 tracking-[4px] uppercase font-bold text-center">
              © 2024 ENGINEERED BY PANKAJ KUSHWAHA • ALL SYSTEMS GO.
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
