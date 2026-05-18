/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useMotionTemplate, AnimatePresence } from "motion/react";
import { PORTFOLIO_DATA } from "@/data";
import { ArrowUpRight, X, Cpu, Settings, Activity, HardDrive, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { Magnetic } from "@/components/animations/Magnetic";

function ProjectModal({ project, isOpen, onClose }: { project: any; isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl glass-dark rounded-[2rem] md:rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-[0_0_100px_rgba(99,102,241,0.3)] bg-[#0A0F1E] max-h-[85vh] md:max-h-[90vh]"
            >
              {/* Left side: Technical Overview */}
              <div className="flex-1 p-6 md:p-12 overflow-y-auto scrollbar-thin scrollbar-thumb-[#6366F1]/20 min-h-0">
                  <div className="flex items-center gap-4 mb-8 sticky top-0 bg-[#0A0F1E] backdrop-blur-md pb-6 z-20 border-b border-white/10">
                    <div className="flex gap-1.5">
                      <motion.div 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                        className="w-3 h-3 rounded-full bg-red-500" 
                      />
                      <motion.div 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                        className="w-3 h-3 rounded-full bg-yellow-500" 
                      />
                      <motion.div 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                        className="w-3 h-3 rounded-full bg-green-500" 
                      />
                    </div>
                    <div className="h-4 w-[1px] bg-white/20 mx-2" />
                    <div>
                      <h4 className="text-[10px] font-mono text-[#6366F1] font-black tracking-[0.2em] uppercase">SYSTEM_MANIFEST</h4>
                      <p className="text-[9px] font-mono text-white/30 uppercase tracking-[0.3em]">Status::Secure_Runtime</p>
                    </div>
                  </div>

              <h2 className="text-4xl font-black text-white mb-6 tracking-tighter">
                {project.title}
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-mono font-black text-[#06B6D4] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Activity className="w-3 h-3" /> System_Summary
                  </h3>
                  <p className="text-white/60 leading-relaxed text-sm font-medium">
                    {project.longDescription}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-mono font-black text-[#6366F1] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Settings className="w-3 h-3" /> Technical_Specs
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(project.specs || {}).map(([key, value]: [string, any]) => (
                      <div key={key} className="glass-dark border border-white/10 rounded-xl p-4 bg-white/5 hover:border-[#6366F1]/30 transition-colors">
                        <span className="text-[9px] font-mono text-white/40 uppercase block mb-1 tracking-widest">{key}</span>
                        <span className="text-xs font-mono text-white font-black">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-8">
                  <div className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] border-t border-white/5 pt-8 w-full flex justify-between items-center">
                    <span>Reference_Architecture::v4.0</span>
                    <span className="flex items-center gap-2">
                       <div className="w-1 h-1 rounded-full bg-[#6366F1] animate-pulse" />
                       System_Stable
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Visual & HUD */}
            <div className="hidden md:flex flex-1 bg-black/40 border-l border-white/5 p-8 flex-col relative overflow-hidden">
               {/* Background visual mockup */}
               <div className="absolute inset-0 opacity-20 pointer-events-none">
                 <img src={project.image} className="w-full h-full object-cover blur-md" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
               </div>

               <div className="relative z-10 flex flex-col h-full gap-8">
                 <div className="aspect-square rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative group">
                    <img src={project.image} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0" />
                    <div className="absolute inset-0 bg-[#6366F1]/10 pointer-events-none" />
                    <div className="absolute inset-x-0 h-[100px] bg-gradient-to-b from-[#6366F1]/20 to-transparent top-0 animate-shimmer" />
                 </div>

                 <div className="flex-1 glass-dark rounded-2xl border border-white/5 p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                       <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Serial_Monitor</span>
                       <div className="flex gap-1.5">
                          {[...Array(3)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/10" />)}
                       </div>
                    </div>
                    <div className="flex-1 font-mono text-[9px] text-[#06B6D4] space-y-1.5 opacity-60">
                       <p>{`> [SYSTEM] Initializing ${project.id}...`}</p>
                       <p>{`> [MODULE] Loading driver stack...`}</p>
                       <p>{`> [SENSOR] Calibrating primary IMU...`}</p>
                       <p>{`> [INFO] UART1: 115200 8N1`}</p>
                       <p>{`> [TASK] RTOS Loop: 1.2ms [STABLE]`}</p>
                       <motion.div 
                         animate={{ opacity: [1, 0] }}
                         transition={{ duration: 0.8, repeat: Infinity }}
                         className="w-1.5 h-3 bg-[#6366F1]/50 mt-2" 
                       />
                    </div>
                 </div>
               </div>
            </div>

            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 md:w-12 md:h-12 rounded-full glass-dark border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:bg-[#6366F1] hover:border-[#6366F1] transition-all z-50 shadow-2xl"
            >
              <X className="w-5 h-5 md:w-6 h-6" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ProjectCard({ project, idx, onClick }: { project: any; idx: number; onClick: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const activeColor = idx % 2 === 0 ? "#6366F1" : "#06B6D4";

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        delay: idx * 0.1,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }}
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "group relative glass-dark rounded-[2rem] overflow-hidden border border-white/5 transition-all duration-500 flex flex-col hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]",
        idx % 2 === 0 ? "hover:border-[#6366F1]/50" : "hover:border-[#06B6D4]/50",
        idx === 0 || idx === 3 ? "md:col-span-2" : ""
      )}
    >
      {/* Background with Hover Reveal */}
      <div className="absolute inset-0 z-0">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-[#020617]/60 group-hover:bg-[#020617]/20 transition-colors duration-500" />
      </div>

      {/* "Window" Header HUD */}
      <div className="relative z-20 px-6 py-4 bg-[#0A1225] border-b border-white/10 flex justify-between items-center group-hover:bg-[#0E172C] transition-colors duration-500">
         <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
               <div className="w-2.5 h-2.5 rounded-full bg-red-500/30 group-hover:bg-red-500/60 transition-colors" />
               <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30 group-hover:bg-yellow-500/60 transition-colors" />
               <div className="w-2.5 h-2.5 rounded-full bg-green-500/30 group-hover:bg-green-500/60 transition-colors" />
            </div>
            <div className="h-3 w-[1px] bg-white/10 mx-1" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-[0.3em] font-black">OS_KERNEL::RUNTIME</span>
         </div>
         <div className="flex gap-3 items-center">
            <div className="flex items-center gap-2">
               <motion.div 
                 animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" 
               />
               <span className="text-[7px] font-mono text-[#6366F1] opacity-0 group-hover:opacity-100 transition-all uppercase font-black tracking-widest">STABLE_LINK</span>
            </div>
            <Terminal size={12} className="text-white/20 group-hover:text-white/50 transition-colors" />
         </div>
      </div>

      <div className="relative z-10 p-8 h-full flex flex-col justify-end min-h-[300px]">
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-3">
              <span className={cn(
                "text-[10px] font-mono font-bold px-3 py-1 rounded bg-white/5 border text-white/70 tracking-wider",
                idx % 2 === 0 ? "border-[#6366F1]/30" : "border-[#06B6D4]/30"
              )}>
                {project.category}
              </span>
             <div className="flex-1 h-[1px] bg-white/5" />
          </div>
          <h3 className="text-3xl font-black tracking-tighter mb-2 text-white/90 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-white/60 text-sm max-w-lg mb-6 line-clamp-2 font-medium">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {project.tags.slice(0, 3).map((tag: string) => (
              <span 
                key={tag} 
                className={cn(
                  "text-[9px] font-mono uppercase tracking-widest border px-2 py-1 rounded-lg transition-all duration-300",
                  idx % 2 === 0 
                    ? "text-[#6366F1] border-[#6366F1]/20 bg-[#6366F1]/5 group-hover:bg-[#6366F1]/20 group-hover:border-[#6366F1]/40" 
                    : "text-[#06B6D4] border-[#06B6D4]/20 bg-[#06B6D4]/5 group-hover:bg-[#06B6D4]/20 group-hover:border-[#06B6D4]/40"
                )}
              >
                {tag}
              </span>
            ))}
          </div>
          <motion.button
            onClick={onClick}
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-2xl glass-dark border border-white/10 flex items-center justify-center group-hover:bg-[#6366F1] group-hover:border-[#6366F1] transition-all shadow-xl"
          >
            <ArrowUpRight className="w-6 h-6 text-white/40 group-hover:text-black transition-colors" />
          </motion.button>
        </div>
      </div>

      {/* Interactive Spotlight */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${activeColor}10, transparent 80%)`,
        }}
      />
    </motion.div>
  );
}

export default function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"industrial" | "college">("industrial");

  const filteredProjects = projects.filter((p: any) => p.group === activeTab);

  return (
    <section id="projects" className="py-32 px-6 bg-[#020617]/50 relative overflow-hidden">
      {/* Background decorative grids */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'linear-gradient(#6366F1 1px, transparent 1px), linear-gradient(90deg, #6366F1 1px, transparent 1px)', backgroundSize: '100px 100px' }} 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <Reveal delay={0.2}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-[1px] bg-[#6366F1]" />
                <span className="text-[#6366F1] font-mono text-xs tracking-widest uppercase font-black">Engineering Portfolio</span>
              </div>
            </Reveal>
            <Reveal delay={0.3} direction="right">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 uppercase italic">
                SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4] drop-shadow-[0_0_30px_rgba(99,102,241,0.4)] not-italic">SYSTEMS.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-white/40 max-w-xl text-sm font-mono leading-relaxed uppercase tracking-wider font-bold">
                A collection of high-performance hardware and firmware solutions, bridging the gap between clinical-grade medical diagnostics and autonomous industrial robotics.
              </p>
            </Reveal>
          </div>
          
          {/* Enhanced Tab Switcher */}
          <div className="flex p-1.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl relative">
            <motion.div
              layoutId="activeTab"
              className="absolute inset-y-1.5 rounded-xl bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              initial={false}
              animate={{
                x: activeTab === "industrial" ? 0 : "100%",
                width: "50%"
              }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              style={{ left: 6, right: 6, width: 'calc(50% - 6px)' }}
            />
            <button
              onClick={() => setActiveTab("industrial")}
              className={cn(
                "relative z-10 px-8 py-3 text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 rounded-xl",
                activeTab === "industrial" ? "text-black" : "text-white/40 hover:text-white/60"
              )}
            >
              Industrial
            </button>
            <button
              onClick={() => setActiveTab("college")}
              className={cn(
                "relative z-10 px-8 py-3 text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 rounded-xl",
                activeTab === "college" ? "text-black" : "text-white/40 hover:text-white/60"
              )}
            >
              Colleges
            </button>
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                idx={idx} 
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-20 text-center">
             <p className="text-white/20 font-mono italic">No modules found in this sector...</p>
          </div>
        )}
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}

