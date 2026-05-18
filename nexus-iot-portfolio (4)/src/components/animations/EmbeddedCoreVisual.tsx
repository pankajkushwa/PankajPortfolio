/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Cpu } from "lucide-react";

export default function EmbeddedCoreVisual() {
  return (
    <div className="relative w-full h-[500px] lg:h-[600px] flex items-center justify-center overflow-visible">
      {/* Background Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden sm:overflow-visible">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] rounded-full border border-[#6366F1]/10 border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[220px] h-[220px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] rounded-[60px] sm:rounded-[80px] border border-[#06B6D4]/10"
        />
      </div>

      {/* Floating Labels / Stats - Constrained Container */}
      <div className="absolute inset-0 max-w-full sm:max-w-5xl mx-auto pointer-events-none">
        
        {/* Top-Right: Device ID */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[0%] right-[2%] sm:top-[5%] sm:right-[5%] md:top-[10%] md:right-[15%] glass-dark px-2 py-1 sm:px-3 sm:py-2 rounded-lg border border-[#06B6D4]/30 text-[8px] sm:text-[10px] font-mono text-white flex flex-col gap-0.5 sm:gap-1 z-20 shadow-[0_0_15px_rgba(6,182,212,0.1)] backdrop-blur-md"
        >
          <span className="text-[#06B6D4] font-bold">DEVICE_ID:</span>
          <span>0xABCD_1234_EFG</span>
        </motion.div>

        {/* Bottom-Left: Compiler */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[0%] left-[2%] sm:bottom-[5%] sm:left-[5%] md:bottom-[10%] md:left-[15%] glass-dark px-2 py-1 sm:px-3 sm:py-2 rounded-lg border border-[#6366F1]/30 text-[8px] sm:text-[10px] font-mono text-white flex flex-col gap-0.5 sm:gap-1 z-20 shadow-[0_0_15px_rgba(99,102,241,0.1)] backdrop-blur-md"
        >
          <span className="text-[#6366F1] font-bold">COMPILER:</span>
          <span>ARM-GCC v12.2.1</span>
        </motion.div>

        {/* Protocol Monitors (Left Side) */}
        <div className="absolute top-[25%] left-[5%] md:left-[10%] flex flex-col gap-6 scale-90 md:scale-100">
          <div className="text-[10px] font-mono text-[#06B6D4] font-black tracking-widest mb-2 opacity-50 uppercase">Active_Protocols</div>
          {['UART', 'I2C', 'SPI', 'CAN'].map((proto, idx) => (
            <motion.div
              key={proto}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="w-3 h-3 rounded-sm border border-[#6366F1]/50 flex items-center justify-center">
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: idx * 0.1 }}
                    className="w-1.5 h-1.5 bg-[#6366F1] rounded-full" 
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-mono text-white font-bold">{proto}</span>
                <span className="text-[7px] font-mono text-[#6366F1] uppercase">Status: OK</span>
              </div>
              <div className="h-[1px] w-12 md:w-16 bg-gradient-to-r from-[#6366F1]/50 via-transparent to-transparent ml-2" />
            </motion.div>
          ))}
        </div>

        {/* Logic Analyzer / Serial Monitor Mock (Right Side) */}
        <div className="absolute top-[25%] right-[5%] md:right-[8%] w-44 md:w-56 space-y-4 scale-90 md:scale-100">
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             className="glass-dark border border-[#6366F1]/30 rounded-xl overflow-hidden relative shadow-[0_0_30px_rgba(99,102,241,0.1)] backdrop-blur-md"
          >
            {/* Window Header */}
            <div className="bg-[#6366F1]/10 px-3 py-1.5 border-b border-[#6366F1]/20 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#6366F1] animate-pulse" />
                <span className="text-[9px] font-mono text-white font-bold tracking-tighter uppercase">Protocol Alpha</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
              </div>
            </div>
            
            <div className="p-3 bg-black/60 relative group">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full animate-pulse" />
                  <span className="text-[8px] font-mono text-[#06B6D4] font-bold tracking-tight">K_LINK_v4.2</span>
                </div>
                <span className="text-[7px] font-mono text-white/30 tracking-tighter">115200 8N1</span>
              </div>
              
              <div className="space-y-1.5 font-mono text-[8px] h-20 overflow-hidden">
                {[
                  { t: "00:00:01", v: "BOOT", m: "SYS_INIT_OK", c: "text-white/40" },
                  { t: "00:00:02", v: "INFO", m: "CLK_SRC: HSE", c: "text-[#6366F1]" },
                  { t: "00:00:04", v: "WARN", m: "I2C_ADDR_0x3C", c: "text-amber-400/70" },
                  { t: "00:00:05", v: "BUSY", m: "PULLUP_DET...", c: "text-white/60" },
                ].map((log, i) => (
                  <div key={i} className="flex gap-2 items-start leading-none">
                    <span className="text-[6px] text-white/20 shrink-0">[{log.t}]</span>
                    <span className={`font-bold ${log.c} shrink-0`}>{log.v}:</span>
                    <span className="text-white/60 truncate">{log.m}</span>
                  </div>
                ))}
                
                {/* Active Command Line */}
                <div className="flex items-center gap-2 pt-1 border-t border-white/5 mt-2">
                  <span className="text-[#6366F1] font-bold animate-pulse">&gt;</span>
                  <motion.span 
                    initial={{ width: 0 }}
                    animate={{ width: "auto" }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    className="text-white/40 overflow-hidden whitespace-nowrap"
                  >
                    AT+STATUS_CHECK_PROT_A
                  </motion.span>
                  <motion.div 
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="w-1 h-2.5 bg-[#6366F1]/50 shadow-[0_0_5px_rgba(99,102,241,0.5)]"
                  />
                </div>
              </div>

              {/* Status Bar */}
              <div className="mt-2 pt-1 flex justify-between border-t border-white/5 opacity-40">
                <span className="text-[6px] text-white uppercase italic tracking-tighter">Local: connected</span>
                <span className="text-[6px] text-[#06B6D4] font-bold">RX: 14kb/s</span>
              </div>
            </div>

            {/* Horizontal Scanline */}
            <motion.div 
              animate={{ y: [0, 100] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-10 bg-gradient-to-b from-[#6366F1]/5 to-transparent -translate-y-20 z-0 pointer-events-none"
            />
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.3 }}
             className="glass-dark border border-white/5 rounded-xl p-3 h-28 md:h-32 overflow-hidden backdrop-blur-md relative"
          >
            <div className="flex justify-between items-center mb-2">
              <div className="text-[8px] font-mono text-[#6366F1] font-bold uppercase tracking-wider flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#6366F1] rounded-full animate-ping" />
                Logic_Analyzer_v2.0
              </div>
              <span className="text-[7px] font-mono text-white/20">SMPL: 200MHz</span>
            </div>

            <div className="flex flex-col gap-3 h-full relative">
              {/* Timing Grid Vertical Lines */}
              <div className="absolute inset-0 flex justify-between pointer-events-none opacity-10">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-[1px] h-full bg-white" />
                ))}
              </div>

              {[
                { name: "CLK", color: "#6366F1", path: "M0 10 L5 10 L5 0 L10 0 L10 10 L15 10 L15 0 L20 0 L20 10 L25 10 L25 0 L30 0 L30 10 L35 10 L35 0 L40 0 L40 10 L45 10 L45 0 L50 0 L50 10 L55 10 L55 0 L60 0 L60 10 L65 10 L65 0 L70 0 L70 10 L75 10 L75 0 L80 0 L80 10 L85 10 L85 0 L90 0 L90 10 L95 10 L95 0 L100 0" },
                { name: "DIO", color: "#06B6D4", path: "M0 10 L15 10 L15 0 L35 0 L35 10 L60 10 L60 0 L75 0 L75 10 L100 10" },
                { name: "CS", color: "#F43F5E", path: "M0 0 L85 0 L85 10 L100 10" }
              ].map((chan, i) => (
                <div key={i} className="flex items-center gap-2 h-4">
                  <span className="text-[7px] font-mono text-white/40 w-5 font-bold">{chan.name}</span>
                  <div className="flex-1 h-full relative">
                    <svg width="100%" height="100%" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <motion.path
                        d={chan.path}
                        fill="none"
                        stroke={chan.color}
                        strokeWidth="1.5"
                        initial={{ pathLength: 1, x: 0 }}
                        animate={{ x: [-10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-1 right-2">
               <span className="text-[6px] font-mono text-[#06B6D4] opacity-50 uppercase">Stable: 100%</span>
            </div>
          </motion.div>
        </div>

        {/* Runtime/Stack Stats (Floating near core top-left) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[15%] left-[30%] glass-dark px-4 py-2 rounded-xl border border-white/5 text-[10px] font-mono flex items-center gap-3 z-30 shadow-xl backdrop-blur-md hidden md:flex"
        >
          <div className="flex flex-col">
            <span className="text-white/40 text-[8px] uppercase">Runtime</span>
            <span className="text-[#6366F1] font-black text-xs truncate">RTOS_KERNEL</span>
          </div>
          <div className="w-[1px] h-6 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-white/40 text-[8px] uppercase">Stack</span>
            <span className="text-white font-black text-xs">OK</span>
          </div>
        </motion.div>

        {/* Frequency/Duty Stats (Floating near core bottom-right) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[15%] right-[30%] glass-dark px-4 py-2 rounded-xl border border-white/5 text-[10px] font-mono flex items-center gap-3 z-30 shadow-xl backdrop-blur-md hidden md:flex"
        >
          <div className="flex flex-col">
            <span className="text-white/40 text-[8px] uppercase">Freq</span>
            <span className="text-[#06B6D4] font-black text-xs tracking-tighter">480.00MHz</span>
          </div>
          <div className="w-[1px] h-6 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-white/40 text-[8px] uppercase">Duty</span>
            <span className="text-white font-black text-xs">50%</span>
          </div>
        </motion.div>
      </div>

      {/* Pulsing Core - Centralized */}
      <div className="relative z-10 w-48 h-48 md:w-56 md:h-56">
        {/* Core Glow */}
        <div className="absolute inset-0 bg-[#6366F1]/15 rounded-[2rem] blur-3xl animate-pulse" />
        
        {/* Core Body */}
        <motion.div
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full glass-dark rounded-[2rem] md:rounded-[2.5rem] border border-white/10 flex items-center justify-center relative overflow-hidden backdrop-blur-md"
        >
          {/* Animated Internal Circuits / Traces */}
          <div className="absolute inset-0 opacity-30 pointer-events-none scale-110">
            <svg width="100%" height="100%" viewBox="0 0 100 100" className="rotate-45">
              {[...Array(6)].map((_, i) => (
                <motion.path
                  key={i}
                  d={`M${10 + i * 15} 0 L${10 + i * 15} 100`}
                  stroke={i % 2 === 0 ? "#6366F1" : "#06B6D4"}
                  strokeWidth="0.2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.5 }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            </svg>
          </div>

          {/* Central Chip Icon (MCU) */}
          <div className="relative">
            <div className="w-24 h-24 md:w-28 md:h-28 bg-[#0F172A] border-[3px] border-[#6366F1]/80 rounded-xl flex items-center justify-center glow-blue relative z-10 shadow-2xl">
               {/* Chip Pins - More detailed */}
               <div className="absolute -top-[6px] left-3 right-3 flex justify-between">
                 {[...Array(8)].map((_, i) => <div key={i} className="w-[2px] h-[6px] bg-[#6366F1]/60 rounded-full" />)}
               </div>
               <div className="absolute -bottom-[6px] left-3 right-3 flex justify-between">
                 {[...Array(8)].map((_, i) => <div key={i} className="w-[2px] h-[6px] bg-[#6366F1]/60 rounded-full" />)}
               </div>
               <div className="absolute -left-[6px] top-3 bottom-3 flex flex-col justify-between">
                 {[...Array(8)].map((_, i) => <div key={i} className="w-[6px] h-[2px] bg-[#6366F1]/60 rounded-full" />)}
               </div>
               <div className="absolute -right-[6px] top-3 bottom-3 flex flex-col justify-between">
                 {[...Array(8)].map((_, i) => <div key={i} className="w-[6px] h-[2px] bg-[#6366F1]/60 rounded-full" />)}
               </div>
               
               <div className="flex flex-col items-center gap-0.5">
                 <div className="flex items-center gap-1.5">
                   <Cpu className="w-4 h-4 text-[#6366F1]" />
                   <span className="text-white font-black text-xl tracking-tighter">MCU</span>
                 </div>
                 <div className="w-12 h-[1px] bg-white/10" />
                 <span className="text-[#6366F1] text-[9px] font-mono font-bold tracking-widest">ARM_CORTEX</span>
                 <span className="text-white/40 text-[7px] font-mono">STM32H7xx</span>
               </div>
            </div>
            {/* Outer shadow rings */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 1.1, opacity: 0.6 }}
                animate={{ scale: 1.6 + i * 0.4, opacity: 0 }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
                className="absolute inset-0 border border-[#6366F1]/30 rounded-2xl"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
