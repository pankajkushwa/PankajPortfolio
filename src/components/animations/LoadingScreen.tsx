/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOT_SEQUENCES = [
  "INITIALIZING EMBEDDED CORE...",
  "LOADING DEVICE DRIVERS...",
  "CONNECTING IOT MODULES...",
  "ESTABLISHING HAL_RUNTIME...",
  "LINKING FIRMWARE KERNEL...",
  "STARTING CONTROL SYSTEMS...",
  "SYSTEM READY"
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        if (prev < BOOT_SEQUENCES.length - 1) return prev + 1;
        return prev;
      });
    }, 400);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 2;
        return prev;
      });
    }, 30);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1 }}
      className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      {/* Background HUD elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 text-[10px] font-mono space-y-1">
          <div>LATENCY: 12MS</div>
          <div>PACKET LOSS: 0%</div>
          <div>UPTIME: 99.98%</div>
        </div>
        <div className="absolute bottom-10 right-10 text-[10px] font-mono space-y-1 text-right">
          <div>SECURE_LAYER: ACTIVE</div>
          <div>ENCRYPTION: AES-256</div>
          <div>STATUS: COMPLIANT</div>
        </div>
      </div>

      {/* Center Logo & Name */}
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -45 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mb-8"
        >
          {/* Orbital Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 border border-[#6366F1]/20 rounded-full border-dashed"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-12 border border-[#06B6D4]/10 rounded-full border-dashed"
          />

          {/* Main Logo Box */}
          <div className="w-24 h-24 bg-[#6366F1] rounded-2xl flex items-center justify-center glow-blue rotate-45 relative z-10">
            <span className="text-black font-black text-3xl -rotate-45">PK</span>
            {/* Inner circuit lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none -rotate-45">
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-black" />
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black" />
            </div>
          </div>
          
          {/* Layered Glows */}
          <div className="absolute inset-0 bg-[#6366F1]/40 rounded-2xl blur-2xl animate-pulse" />
          <div className="absolute inset-[-20%] bg-[#06B6D4]/10 rounded-full blur-[40px] animate-pulse delay-500" />
        </motion.div>

        {/* Full Name Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-black tracking-[0.2em] text-white flex flex-col items-center gap-2">
            PANKAJ KUSHWAHA
            <span className="h-[1px] w-12 bg-[#6366F1] inline-block" />
          </h2>
          <p className="text-[10px] font-mono text-[#6366F1] uppercase tracking-[0.4em] mt-2 opacity-60">
            Precision System Architect
          </p>
        </motion.div>
      </div>

      {/* Terminal Text */}
      <div className="w-full max-w-md text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-[#6366F1] font-mono text-sm tracking-widest uppercase mb-4 h-6"
          >
            {BOOT_SEQUENCES[index]}
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-[#6366F1] to-[#06B6D4] glow-cyan"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-widest">
          <span>Booting Protocol v4.0.2</span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Grid Background Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
    </motion.div>
  );
}
