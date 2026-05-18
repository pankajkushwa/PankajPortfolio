/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
}

interface Trace {
  points: Point[];
  pulseProgress: number;
  speed: number;
  color: string;
}

export default function PCBBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = Math.max(document.documentElement.scrollHeight, window.innerHeight));

    const traces: Trace[] = [];
    const traceCount = 30;

    const createTrace = (): Trace => {
      const points: Point[] = [];
      let x = Math.random() * width;
      let y = Math.random() * height;
      points.push({ x, y });

      const segments = 3 + Math.floor(Math.random() * 5);
      for (let i = 0; i < segments; i++) {
        const length = 100 + Math.random() * 250;
        const type = Math.random();
        
        if (type < 0.6) {
          // 90 degree
          const dir = Math.floor(Math.random() * 4);
          if (dir === 0) x += length;
          else if (dir === 1) x -= length;
          else if (dir === 2) y += length;
          else y -= length;
        } else {
          // 45 degree
          const diag = length / Math.sqrt(2);
          const dir = Math.floor(Math.random() * 4);
          if (dir === 0) { x += diag; y += diag; }
          else if (dir === 1) { x -= diag; y += diag; }
          else if (dir === 2) { x += diag; y -= diag; }
          else { x -= diag; y -= diag; }
        }
        
        // Keep within bounds with some margin
        x = Math.max(50, Math.min(width - 50, x));
        y = Math.max(50, Math.min(height - 50, y));
        
        points.push({ x, y });
      }

      return {
        points,
        pulseProgress: -Math.random() * 2,
        speed: 0.001 + Math.random() * 0.002,
        color: Math.random() > 0.5 ? "#6366F1" : "#06B6D4",
      };
    };

    for (let i = 0; i < traceCount; i++) {
        traces.push(createTrace());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Static Traces
      traces.forEach(trace => {
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let i = 1; i < trace.points.length; i++) {
          ctx.lineTo(trace.points[i].x, trace.points[i].y);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw Joints/Vias
        trace.points.forEach((p, idx) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
          ctx.fill();
          
          if (idx === 0 || idx === trace.points.length - 1) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
            ctx.stroke();
          }
        });
      });

      // Draw Animated Pulses
      traces.forEach(trace => {
        trace.pulseProgress += trace.speed;
        if (trace.pulseProgress > 1) trace.pulseProgress = -Math.random();

        if (trace.pulseProgress > 0) {
          const totalPoints = trace.points.length - 1;
          const progress = trace.pulseProgress * totalPoints;
          const segmentIndex = Math.floor(progress);
          const segmentProgress = progress % 1;

          if (segmentIndex < totalPoints) {
            const p1 = trace.points[segmentIndex];
            const p2 = trace.points[segmentIndex + 1];
            const x = p1.x + (p2.x - p1.x) * segmentProgress;
            const y = p1.y + (p2.y - p1.y) * segmentProgress;

            // Bloom/Glow
            ctx.shadowBlur = 15;
            ctx.shadowColor = trace.color;
            ctx.fillStyle = trace.color;
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.shadowBlur = 0;
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.arc(x, y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      
      // Clear and regenerate traces on major resize to avoid cutting
      traces.length = 0;
      for (let i = 0; i < traceCount; i++) {
        traces.push(createTrace());
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    handleResize();
    animate();

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden opacity-30 sm:opacity-40">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
    </div>
  );
}
