/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { FileCode, Terminal, Cpu, HardDrive, Settings, Search, GitBranch } from "lucide-react";

const CODE_SNIPPET = `// Hardware Abstraction Layer
void UART_Init(uint32_t baud) {
  UART1->CR1 &= ~UART_CR1_UE; // Disable
  
  // Set Baud Rate for System Clock
  UART1->BRR = SystemCoreClock / baud;
  
  // 8-bit, 1 Stop, No Parity
  UART1->CR1 |= (UART_CR1_TE | UART_CR1_RE);
  UART1->CR1 |= UART_CR1_UE; // Enable
}

void main() {
  SystemInit();
  UART_Init(115200);
  
  while(1) {
    if (HAL_GPIO_Read(BUTTON_PIN)) {
      Protocol_A_Send(0xAF);
    }
  }
}`;

export default function CodeVisualizer() {
  return (
    <div className="w-full h-full glass-dark rounded-[2.5rem] border border-white/10 flex flex-col overflow-hidden font-mono bg-[#0F172A]/80 backdrop-blur-xl shadow-2xl relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#6366F1]/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#06B6D4]/5 blur-[120px] rounded-full" />
      </div>

      {/* IDE Top Bar */}
      <div className="h-10 bg-black/40 border-b border-white/5 flex items-center justify-between px-4 relative z-10">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] shadow-[0_0_5px_rgba(255,95,86,0.4)]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] shadow-[0_0_5px_rgba(255,189,46,0.4)]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] shadow-[0_0_5px_rgba(39,201,63,0.4)]" />
        </div>
        <div className="flex items-center gap-2 text-[10px] text-white/40">
           <FileCode className="w-3 h-3 text-[#6366F1]" />
           <span className="font-bold tracking-tight">main.c</span>
           <span className="text-white/10 mx-1">/</span>
           <span className="text-[#6366F1]/60">src/drivers/uart</span>
        </div>
        <div className="flex gap-4 opacity-40">
           <div className="w-3 h-[1px] bg-white" />
           <div className="w-3 h-3 border border-white rounded-sm" />
           <div className="w-3 h-3 border-r border-b border-white" />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Activity Bar */}
        <div className="w-12 bg-black/40 border-r border-white/5 flex flex-col items-center py-6 gap-8 opacity-40 hover:opacity-100 transition-opacity">
           <FileCode className="w-5 h-5 text-[#6366F1]" />
           <Search className="w-5 h-5 text-white/60" />
           <GitBranch className="w-5 h-5 text-white/60" />
           <HardDrive className="w-5 h-5 text-white/60" />
           <div className="mt-auto pb-4">
             <Settings className="w-5 h-5 text-white/40" />
           </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 relative p-0 overflow-hidden bg-[#0A0F1E]/95">
          {/* Editor background grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ backgroundImage: 'linear-gradient(#6366F1 1px, transparent 1px), linear-gradient(90deg, #6366F1 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
          />

          {/* Scanline Effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-10">
             <div className="w-full h-1 bg-gradient-to-b from-[#6366F1]/40 to-transparent animate-scanline" />
          </div>

          {/* Active Line Glow */}
          <motion.div 
            animate={{ y: [0, 14, 28, 42, 56, 70, 84, 98, 112, 126, 140, 154, 168, 182, 196, 210, 224, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-[14px] bg-[#6366F1]/10 border-y border-[#6366F1]/20 z-0 pointer-events-none"
          />

          <div className="flex h-full relative">
            {/* Line Numbers */}
            <div className="w-10 bg-black/20 text-white/10 text-[9px] flex flex-col items-center pt-4 select-none font-mono border-r border-white/5">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="h-[14px] leading-none">{i + 1}</div>
              ))}
            </div>

            {/* Code Content */}
            <div className="flex-1 pl-4 pt-4 text-[11px] leading-[14px] font-mono relative overflow-hidden">
               <pre className="whitespace-pre group">
                 {CODE_SNIPPET.split('\n').map((line, i) => (
                   <motion.div 
                     key={i}
                     initial={{ x: -5, opacity: 0 }}
                     animate={{ x: 0, opacity: 1 }}
                     transition={{ delay: i * 0.08 }}
                     className="flex relative h-[14px]"
                   >
                     <span className="text-white/80">
                        {line.startsWith('//') ? (
                          <span className="text-emerald-500/50 italic">{line}</span>
                        ) : line.includes('HAL_') || line.includes('UART_') ? (
                           <>
                             <span className="text-[#6366F1]">{line.substring(0, line.indexOf('('))}</span>
                             <span className="text-white/40">{line.substring(line.indexOf('('))}</span>
                           </>
                        ) : (
                          line.split(/(\(|\)|\{|\}|\;|0x[0-9A-F]+|\s+)/).map((part, idx) => {
                            if (idx % 2 === 0 && part.trim() !== '') {
                              // Keywords
                              if (['void', 'while', 'if', 'return', 'uint32_t'].includes(part)) {
                                return <span key={idx} className="text-[#6366F1] font-bold">{part}</span>;
                              }
                              // Macros / Constants
                              if (part === part.toUpperCase() && part.length > 2) {
                                return <span key={idx} className="text-amber-300/80">{part}</span>;
                              }
                              // Hex
                              if (part.startsWith('0x')) {
                                return <span key={idx} className="text-[#06B6D4] font-bold">{part}</span>;
                              }
                              return <span key={idx} className="text-white/70">{part}</span>;
                            }
                            return <span key={idx} className="text-white/20">{part}</span>;
                          })
                        )}
                     </span>
                   </motion.div>
                 ))}
               </pre>
            </div>
          </div>

          {/* Register HUD */}
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-6 right-6 w-44 glass-dark border border-white/10 rounded-2xl p-4 shadow-2xl z-20 overflow-hidden backdrop-blur-md group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1]/10 to-transparent pointer-events-none" />
             
             {/* Animating Data Lines in HUD background */}
             <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#6366F1]/40 to-transparent animate-shimmer" />

             <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-[#06B6D4] animate-pulse" />
                  <span className="text-[9px] font-black text-white/60 tracking-wider">HAL_CORE</span>
                </div>
                <div className="px-1.5 py-0.5 rounded bg-[#06B6D4]/10 text-[7px] text-[#06B6D4] font-bold">RUNNING</div>
             </div>

             <div className="space-y-2">
                {[
                  { r: "R00", v: "0x20002A10" },
                  { r: "PC ", v: "0x08001F04" },
                  { r: "SP ", v: "0x2001FFFC" },
                  { r: "LR ", v: "0x08000AD0" },
                ].map((reg, i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    <div className="flex justify-between text-[8px] font-mono font-bold tracking-tight">
                      <span className="text-white/30 uppercase">{reg.r}</span>
                      <motion.span 
                        animate={{ 
                          color: ["rgba(255,255,255,0.4)", "rgba(6,182,212,1)", "rgba(255,255,255,0.4)"],
                          opacity: [0.6, 1, 0.6]
                        }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                        className="text-[#06B6D4]"
                      >
                        {reg.v}
                      </motion.span>
                    </div>
                    <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                         animate={{ width: ["10%", "90%", "30%"] }}
                         transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                         className="h-full bg-[#6366F1]/40" 
                       />
                    </div>
                  </div>
                ))}
             </div>
             
             {/* Mini Stack Chart */}
             <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-2">
                <span className="text-[7px] text-white/20 uppercase font-black">Memory_Utilization</span>
                <div className="flex gap-1 h-8 items-end">
                  {[...Array(12)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: `${20 + Math.random() * 80}%` }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                      className="flex-1 bg-[#6366F1]/30 rounded-t-sm"
                    />
                  ))}
                </div>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Terminal View */}
      <div className="h-32 bg-[#050810] border-t border-white/10 p-4 relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 text-[9px] text-white/60 font-bold tracking-widest">
             <Terminal className="w-3.5 h-3.5 text-[#6366F1]" />
             <span className="uppercase">Output — [DEBUG_CON]</span>
          </div>
          <div className="flex items-center gap-4 text-[8px] text-emerald-400 font-mono">
             <span className="opacity-40 uppercase">Optimization: -Os</span>
             <div className="flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
               <span className="font-black">Ready</span>
             </div>
          </div>
        </div>

        <div className="space-y-1.5 font-mono overflow-hidden">
           {[
             { text: "[TASK] Scanning hardware abstraction layers...", color: "text-white/30" },
             { text: "[CC]  main.c -> main.o (thumb2-m4-vfp)", color: "text-white/50" },
             { text: "[HEX] Generating STM32_CORE.bin [32.4 KB]", color: "text-[#6366F1]" },
             { text: "[OK]  System synced. Entry Point: 0x08000100", color: "text-emerald-400/80" },
           ].map((log, i) => (
             <motion.div 
               key={i}
               initial={{ x: -10, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 1.5 + i * 0.4 }}
               className={`text-[10px] items-start flex gap-3 ${log.color} leading-none`}
             >
               <span className="opacity-20 select-none">❯</span>
               <span>{log.text}</span>
             </motion.div>
           ))}
           <div className="flex items-center gap-2 pt-1 opacity-60">
             <span className="text-[#6366F1] text-[10px] font-bold animate-pulse">❯</span>
             <motion.div 
               animate={{ opacity: [1, 0] }}
               transition={{ duration: 1, repeat: Infinity }}
               className="w-2 h-3.5 bg-[#6366F1]/60 shadow-[0_0_10px_rgba(99,102,241,0.6)]"
             />
           </div>
        </div>
      </div>
    </div>
  );
}
