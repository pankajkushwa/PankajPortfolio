/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useAnimationControls } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import { Quote, X, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const { testimonials } = PORTFOLIO_DATA;
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();

  const shouldScroll = testimonials.length > 3;
  const displayItems = shouldScroll ? [...testimonials, ...testimonials, ...testimonials] : testimonials;

  useEffect(() => {
    if (shouldScroll && !isPaused) {
      controls.start({
        x: "-33.33%",
        transition: {
          duration: testimonials.length * 8, // Smooth speed based on count
          ease: "linear",
          repeat: Infinity,
        },
      });
    } else {
      controls.stop();
    }
  }, [isPaused, controls, shouldScroll, testimonials.length]);

  return (
    <section id="testimonials" className="py-32 px-6 relative bg-[#020617] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[#6366F1]/5 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Animated light rays */}
      <motion.div 
        animate={{ opacity: [0.1, 0.2, 0.1], rotate: [0, 45, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute -top-1/4 -left-1/4 w-full h-full bg-gradient-to-br from-[#6366F1]/10 to-transparent blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
          >
            <ShieldCheck size={14} className="text-[#6366F1]" />
            <span className="text-[#6366F1] font-mono text-[10px] tracking-[0.4em] uppercase font-black">Verification_Success</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-8"
          >
            SYSTEM <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] via-[#06B6D4] to-[#6366F1] bg-[length:200%_auto] animate-gradient drop-shadow-[0_0_30px_rgba(99,102,241,0.3)]">VALIDATION.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/40 text-sm font-mono uppercase tracking-[0.2em] max-w-2xl mx-auto leading-relaxed"
          >
            Authenticated feedback and validation reports from industrial partners, hospital networks, and research laboratories.
          </motion.p>
        </div>

        {/* Marquee Container */}
        <div 
          className={cn(
            "relative overflow-hidden rounded-[3rem]",
            shouldScroll ? "cursor-grab active:cursor-grabbing" : ""
          )}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {shouldScroll && (
            <>
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020617] to-transparent z-20 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020617] to-transparent z-20 pointer-events-none" />
            </>
          )}

          <motion.div
            animate={shouldScroll ? controls : {}}
            className={cn(
              "flex gap-8",
              shouldScroll ? "w-max pb-12" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center"
            )}
          >
            {displayItems.map((testimonial, idx) => (
              <TestimonialCard 
                key={`${testimonial.name}-${idx}`} 
                testimonial={testimonial} 
                onReadMore={() => setSelectedReview(testimonial)}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedReview && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReview(null)}
              className="absolute inset-0 bg-[#020617]/95 backdrop-blur-2xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40, rotateX: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-[#0A1225] border border-white/10 rounded-[2.5rem] shadow-[0_0_100px_rgba(99,102,241,0.2)] overflow-hidden flex flex-col"
            >
              {/* Technical Header */}
              <div className="px-8 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <div className="h-4 w-[1px] bg-white/10 mx-2" />
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.3em]">Validation_Log::Report_{selectedReview.name.split(' ')[0].toUpperCase()}</span>
                </div>
                <button 
                  onClick={() => setSelectedReview(null)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12">
                {/* Modal Decor */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#06B6D4]/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#6366F1]/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Quote size={48} className="text-[#6366F1] mb-8 opacity-40" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className="text-xl md:text-3xl text-white/90 italic leading-[1.6] mb-12 font-medium tracking-tight">
                      "{selectedReview.text}"
                    </p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col md:flex-row md:items-center gap-8 pt-10 border-t border-white/5"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#6366F1]/20 to-[#06B6D4]/20 border border-white/10 flex items-center justify-center text-3xl font-black text-white shadow-2xl">
                        {selectedReview.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-2xl font-black text-white mb-1">{selectedReview.name}</div>
                        <div className="text-xs font-mono text-[#06B6D4] uppercase tracking-[0.2em] font-bold">{selectedReview.company}</div>
                      </div>
                    </div>
                    
                    <div className="md:ml-auto flex items-center gap-4 text-white/20 font-mono text-[9px] uppercase tracking-[0.3em]">
                       <div className="h-[1px] w-8 bg-white/10" />
                       Verified_Partner
                    </div>
                  </motion.div>

                  {/* Aesthetic Technical HUD element at bottom */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-12 flex gap-4"
                  >
                    <div className="flex-1 h-32 rounded-3xl border border-white/5 bg-white/[0.02] p-6 flex flex-col justify-between">
                       <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Network_Stability</span>
                       <div className="flex items-end gap-1 h-12">
                          {[...Array(12)].map((_, i) => (
                            <div 
                              key={i} 
                              className="w-full bg-[#6366F1]/20 rounded-t-sm"
                              style={{ height: `${20 + Math.random() * 80}%` }}
                            />
                          ))}
                       </div>
                    </div>
                    <div className="flex-1 h-32 rounded-3xl border border-white/5 bg-white/[0.02] p-6 flex flex-col justify-between">
                       <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Trust_Index</span>
                       <div className="text-3xl font-black text-white/40 font-mono tracking-tighter">
                          100<span className="text-[#6366F1]">.00</span>
                       </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function TestimonialCard({ testimonial, onReadMore }: { testimonial: any; onReadMore: () => void }) {
  const isLongText = testimonial.text.length > 180;
  const displayText = isLongText ? testimonial.text.slice(0, 180).trim() + "..." : testimonial.text;

  return (
    <div className="w-[450px] flex-shrink-0">
      <div className="glass-dark border border-white/10 p-10 rounded-[3rem] relative h-full flex flex-col group/card hover:border-[#6366F1]/40 transition-all duration-500 shadow-xl">
        <div className="absolute top-8 right-8 text-white/5 group-hover/card:text-[#6366F1]/20 transition-all duration-500 scale-150 rotate-12">
          <Quote size={48} fill="currentColor" />
        </div>
        
        <div className="relative z-10 flex flex-col h-full">
          <p className="text-white/70 text-base italic leading-relaxed mb-8 flex-grow font-medium">
            "{displayText}"
          </p>
          
          {isLongText && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onReadMore();
              }}
              className="group/read flex items-center gap-2 text-[10px] font-mono text-[#6366F1] uppercase tracking-widest font-black mb-8 hover:text-white transition-colors"
            >
              Read More
              <ArrowRight size={12} className="group-hover/read:translate-x-1 transition-transform" />
            </button>
          )}

          <div className="flex items-center gap-4 pt-6 border-t border-white/5">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden group-hover/card:border-[#6366F1]/40 transition-colors">
              <span className="text-sm font-black text-white/50 group-hover/card:text-[#6366F1]">
                {testimonial.name.charAt(0)}
              </span>
            </div>
            <div>
              <div className="font-black text-white group-hover/card:text-[#6366F1] transition-colors">{testimonial.name}</div>
              <div className="text-[9px] font-mono text-white/30 uppercase tracking-[0.2em]">{testimonial.company}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
