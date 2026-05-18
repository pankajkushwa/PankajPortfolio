/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "motion/react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import GridBackground from "@/components/animations/GridBackground";
import PCBBackground from "@/components/animations/PCBBackground";
import CustomCursor from "@/components/animations/MouseGlow";
import LoadingScreen from "@/components/animations/LoadingScreen";
import ChatButton from "@/components/ui/ChatButton";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    if (!isLoading) {
      lenis.resize();
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [isLoading]);

  return (
    <TooltipProvider>
      <div className="relative min-h-screen bg-[#020617] font-sans">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
          ) : (
            <div key="content" className="relative">
              {/* Cinematic Elements */}
              <div className="noise-overlay" />
              <GridBackground />
              <PCBBackground />
              <CustomCursor />
              
              <Navbar />
              
              <main className="relative">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Services />
                <Testimonials />
                <Contact />
              </main>

              <Footer />
              <ChatButton />
            </div>
          )}
        </AnimatePresence>
      </div>
    </TooltipProvider>
  );
}
