import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  key?: string;
  project: any;
  onClick: () => void;
  variants: any;
}

export function ProjectCard({ project, onClick, variants }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values to track normalize coordinate system (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Soft spring physics configuration for high-fidelity response and damping
  const springConfig = { damping: 22, stiffness: 200, mass: 0.6 };

  // Map normalized coordinates to rotation angles (subtle tilt limit of 12 degrees)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

  // Dynamic light sheen reflections
  const sheenOpacity = useSpring(useTransform(mouseY, [-0.5, 0.5], [0.05, 0.2]), springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate relative mouse coordinates normlized between -0.5 and 0.5
    const relativeX = (event.clientX - rect.left) / width - 0.5;
    const relativeY = (event.clientY - rect.top) / height - 0.5;

    mouseX.set(relativeX);
    mouseY.set(relativeY);
  };

  const handleMouseLeave = () => {
    // Reset back to absolute center
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={variants}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1200px",
      }}
      whileHover={{
        scale: 1.03,
        borderColor: "rgba(139, 92, 246, 0.45)",
        boxShadow: "0 22px 45px -10px rgba(139, 92, 246, 0.28)",
      }}
      className="group glass-panel rounded-2xl overflow-hidden border border-violet-500/10 cursor-pointer shadow-2xl relative transition-colors duration-300"
    >
      {/* 3D Sheen Highlight Overlay */}
      <motion.div
        style={{
          opacity: sheenOpacity,
          transform: "translateZ(8px)",
          background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 80%)",
        }}
        className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay"
      />

      {/* Card Visual Stage */}
      <div 
        style={{ transform: "translateZ(10px)" }}
        className="h-64 overflow-hidden relative bg-slate-950 flex items-center justify-center font-sans"
      >
        <motion.img
          src={project.img}
          alt={project.title}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover select-none"
          referrerPolicy="no-referrer"
        />

        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030013] via-black/10 to-transparent opacity-80 group-hover:opacity-40 transition-opacity pointer-events-none" />

        {/* Dynamic sliding text excerpt layout */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030013] via-[#0a0625]/95 to-transparent p-5 pt-16 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 flex flex-col justify-end pointer-events-none group-hover:pointer-events-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] mb-1.5 flex items-center gap-1.5 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 animate-pulse" />
            <span>Project Vision Excerpt</span>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans line-clamp-3">
            {project.description}
          </p>
          <div className="flex items-center gap-1.5 mt-3.5 text-[10px] font-mono font-extrabold uppercase tracking-widest text-fuchsia-400 group-hover:text-fuchsia-300 transition-colors">
            <span>Launch Blueprint</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Text Card elements */}
      <div 
        style={{ transform: "translateZ(15px)" }}
        className="p-5 bg-gradient-to-b from-[#0b0724] to-[#040114]/90 border-t border-violet-950/40 relative z-10"
      >
        <span className="text-[10px] font-mono font-bold tracking-widest text-fuchsia-400 uppercase">{project.badge}</span>
        <div className="flex items-center justify-between gap-2 mt-1">
          <h4 className="text-base font-bold text-white uppercase tracking-tight truncate">{project.title}</h4>
          <span className="text-[9px] font-mono bg-violet-900/40 px-2 py-0.5 rounded text-violet-300 font-semibold uppercase">{project.category}</span>
        </div>
      </div>
    </motion.div>
  );
}
