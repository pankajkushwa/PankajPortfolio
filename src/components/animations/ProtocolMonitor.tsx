/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Activity, Cpu, Hexagon, Terminal } from "lucide-react";

export default function ProtocolMonitor() {
  return (
    <div className="w-full h-full relative p-6 font-mono overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10" 
        style={{ 
          backgroundImage: 'radial-gradient(#6366F1 1px, transparent 1px)', 
          backgroundSize: '20px 20px' 
        }} 
      />

      <div className="flex flex-col h-full gap-4 relative z-10">
        {/* Header HUD */}
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#6366F1] animate-pulse" />
            <span className="text-[10px] font-black text-white/80 tracking-widest uppercase">Protocol Alpha Active</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex flex-col items-end">
               <span className="text-[8px] text-white/40 uppercase">Bus_Load</span>
               <span className="text-[10px] text-[#06B6D4] font-bold">14.2%</span>
             </div>
             <div className="w-[1px] h-6 bg-white/10" />
             <div className="flex flex-col items-end">
               <span className="text-[8px] text-white/40 uppercase">Errors</span>
               <span className="text-[10px] text-red-400 font-bold">0</span>
             </div>
          </div>
        </div>

        {/* Main Oscilloscope / Waveform Area */}
        <div className="flex-1 flex gap-4 overflow-hidden">
          {/* Left: Waveforms */}
          <div className="flex-[2] glass-dark rounded-2xl border border-white/5 relative overflow-hidden bg-black/60 p-4">
             {/* Scanlines Overlay */}
             <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
             
             <div className="flex flex-col h-full gap-4">
               {[
                 { label: "CH0: CLK", color: "#6366F1", freq: "400kHz", d: "M0 10 L10 10 L10 0 L20 0 L20 10 L30 10 L30 0 L40 0 L40 10 L50 10 L50 0 L60 0 L60 10 L70 10 L70 0 L80 0 L80 10 L90 10 L90 0 L100 0" },
                 { label: "CH1: SDA", color: "#06B6D4", freq: "DATA", d: "M0 10 L15 10 L15 0 L35 0 L35 10 L60 10 L60 0 L75 0 L75 10 L100 10" },
                 { label: "CH2: MISO", color: "#8B5CF6", freq: "IDLE", d: "M0 10 L40 10 L40 0 L45 0 L45 10 L90 10 L90 0 L100 0" },
                 { label: "CH3: MOSI", color: "#EC4899", freq: "BUSY", d: "M0 0 L85 0 L85 10 L100 10" }
               ].map((chan, i) => (
                 <div key={i} className="space-y-1">
                   <div className="flex justify-between text-[7px] text-white/40 uppercase font-bold">
                      <span>{chan.label}</span>
                      <span className="text-white/20">{chan.freq}</span>
                   </div>
                   <div className="h-6 w-full relative">
                     <svg width="100%" height="100%" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <motion.path
                          d={chan.d}
                          fill="none"
                          stroke={chan.color}
                          strokeWidth="1"
                          initial={{ x: 0 }}
                          animate={{ x: [-10, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                        />
                     </svg>
                   </div>
                 </div>
               ))}
             </div>

             {/* Measurement Cursor */}
             <motion.div 
               animate={{ x: ["5%", "95%", "5%"] }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-0 bottom-0 w-[1px] bg-white/20 z-20"
             >
                <div className="absolute top-0 -translate-x-1/2 bg-white/10 px-1 py-0.5 rounded text-[5px] text-white/60">T: 4.2ms</div>
             </motion.div>
          </div>

          {/* Right: Packet Decode Stream */}
          <div className="flex-1 glass-dark rounded-2xl border border-white/5 bg-black/80 p-3 overflow-hidden flex flex-col">
             <div className="text-[7px] text-[#6366F1] font-black mb-2 uppercase tracking-widest border-b border-white/5 pb-1">Packet_Decoder</div>
             <div className="flex-1 space-y-1 overflow-hidden">
                {[
                  { p: "0x3C", sm: "WRITE", st: "ACK" },
                  { p: "0xAF", sm: "READ", st: "NACK" },
                  { p: "0x00", sm: "RESET", st: "DONE" },
                  { p: "0xFF", sm: "SYNC", st: "OK" },
                  { p: "0x42", sm: "DATA", st: "ACK" },
                  { p: "0x1A", sm: "CMD", st: "OK" },
                ].map((pkt, i) => (
                  <motion.div 
                    key={i}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex justify-between items-center text-[7px] font-mono p-1 rounded hover:bg-white/5"
                  >
                    <span className="text-white font-bold">{pkt.p}</span>
                    <span className="text-white/40">{pkt.sm}</span>
                    <span className={pkt.st === 'NACK' ? "text-red-400" : "text-green-400"}>{pkt.st}</span>
                  </motion.div>
                ))}
             </div>
             {/* Simple Memory Map / Stack Visualizer */}
             <div className="mt-2 pt-2 border-t border-white/10">
                <div className="text-[6px] text-white/30 uppercase mb-1">Stack_Usage</div>
                <div className="h-1.5 w-full bg-white/5 rounded-full flex gap-0.5 overflow-hidden">
                   <div className="h-full bg-[#6366F1] w-[40%]" />
                   <div className="h-full bg-[#06B6D4] w-[20%]" />
                   <div className="h-full bg-white/10 w-[10%]" />
                </div>
             </div>
          </div>
        </div>

        {/* Footer HUD */}
        <div className="flex justify-between items-center text-[8px] text-white/30">
          <div className="flex items-center gap-3">
             <span className="flex items-center gap-1"><Terminal className="w-2 h-2" /> ARM_CORTEX_H7</span>
             <span className="flex items-center gap-1"><Cpu className="w-2 h-2" /> VCC: 3.31V</span>
          </div>
          <span className="flex items-center gap-1 uppercase tracking-widest text-[#06B6D4] font-bold">Signal_Stable: 100%</span>
        </div>
      </div>

      {/* Technical Labels around the perimeter */}
      <div className="absolute top-4 left-4 text-[6px] text-white/5 tracking-[1em] rotate-90 origin-left">EMBEDDED_CORE_HAL</div>
      <div className="absolute bottom-4 right-4 text-[6px] text-white/5 tracking-[1em] -rotate-90 origin-right">FIRMWARE_X_ENGINE</div>
    </div>
  );
}
