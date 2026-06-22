import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  X,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Share2,
  Twitter,
  Linkedin,
  MessageCircle,
  Copy,
  CheckCircle,
  Check,
  ArrowRight
} from 'lucide-react';
import { getProjectImages } from '../App';

interface ProjectShowcaseModalProps {
  selectedProject: any;
  handleCloseProject: () => void;
  activeImgIdx: number;
  setActiveImgIdx: React.Dispatch<React.SetStateAction<number>>;
  fullScreenTheater: boolean;
  setFullScreenTheater: (fullscreen: boolean) => void;
  copiedProjectId: string | null;
  setCopiedProjectId: (id: string | null) => void;
  setBriefService: (service: string) => void;
  setBriefDesc: (desc: string) => void;
  /** Enable autoplay for the image carousel */
  autoPlay?: boolean;
  /** Interval in milliseconds (default to 4000) */
  autoPlayInterval?: number;
}

export const ProjectShowcaseModal: React.FC<ProjectShowcaseModalProps> = ({
  selectedProject,
  handleCloseProject,
  activeImgIdx,
  setActiveImgIdx,
  fullScreenTheater,
  setFullScreenTheater,
  copiedProjectId,
  setCopiedProjectId,
  setBriefService,
  setBriefDesc,
  autoPlay = false,
  autoPlayInterval = 4000
}) => {
  // Handle auto-play functionality
  useEffect(() => {
    if (!autoPlay || !selectedProject) return;
    const images = getProjectImages(selectedProject);
    if (images.length <= 1) return;

    const timeout = setTimeout(() => {
      setActiveImgIdx((prev) => (prev + 1) % images.length);
    }, autoPlayInterval);

    return () => clearTimeout(timeout);
  }, [activeImgIdx, autoPlay, autoPlayInterval, selectedProject, setActiveImgIdx]);

  if (!selectedProject) return null;

  return (
    <>
      {/* PORTFOLIO INJECT DETAIL MODAL LIGHT-BOX */}
      {!fullScreenTheater && (
        <div 
          onClick={handleCloseProject}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/92 backdrop-blur-lg flex justify-center items-start p-3 sm:p-4 py-8 sm:py-12 animate-fade-in cursor-zoom-out"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#09051e] border border-violet-500/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.25)] relative block my-auto transition-all duration-300 cursor-default"
          >
            
            {/* Header bar with Back / Return button - STICKY AT TOP */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#050212]/98 border-b border-violet-500/20 backdrop-blur-md sticky top-0 z-40 select-none">
              <button 
                onClick={handleCloseProject}
                className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-violet-600/15 border border-violet-500/40 text-xs font-black uppercase tracking-wider text-violet-200 hover:text-white hover:bg-violet-600/30 hover:border-violet-350 shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] cursor-pointer transition-all duration-300 outline-none"
                title="Return to Main Page"
              >
                <ArrowLeft className="w-4 h-4 text-violet-400 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Return to Main Page</span>
              </button>

              <button 
                onClick={handleCloseProject}
                className="w-9 h-9 rounded-full bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-violet-600/20 hover:border-violet-350 cursor-pointer transition-all duration-300 outline-none"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Showcase picture with carousel navigation */}
            <div className="h-64 sm:h-72 bg-black relative flex items-center justify-center overflow-hidden group/carousel">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImgIdx}
                  src={getProjectImages(selectedProject)[activeImgIdx]} 
                  alt={`${selectedProject.title} view ${activeImgIdx + 1}`} 
                  className="w-full h-full object-cover select-none" 
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                />
              </AnimatePresence>
              
              {/* Soft overlay vignette gradient */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09051e] via-[#09051e]/40 to-transparent pointer-events-none"></div>

              {/* Slide Counter Overlay */}
              <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-violet-500/20 text-[10px] font-mono text-violet-300 font-bold select-none z-10">
                IMAGE {activeImgIdx + 1} / {getProjectImages(selectedProject).length}
              </div>

              {/* Theater Mode Trigger Button */}
              <button 
                onClick={() => setFullScreenTheater(true)}
                className="absolute top-4 right-14 z-10 w-8 h-8 rounded-full bg-black/65 border border-violet-500/20 flex items-center justify-center text-zinc-400 hover:text-[#a78bfa] cursor-pointer hover:border-[#a78bfa] transition-all outline-none group/theater"
                title="Enter Full-Screen Theater"
              >
                <Maximize2 className="w-4 h-4 transition-transform group-hover/theater:scale-110" />
              </button>

              {/* Floating Carousel Arrows (Only if multiple images exist) */}
              {getProjectImages(selectedProject).length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImgIdx((prev) => (prev - 1 + getProjectImages(selectedProject).length) % getProjectImages(selectedProject).length);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-violet-500/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#a78bfa] hover:bg-violet-950/45 transition-all cursor-pointer z-10 outline-none"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImgIdx((prev) => (prev + 1) % getProjectImages(selectedProject).length);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-violet-500/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#a78bfa] hover:bg-violet-950/45 transition-all cursor-pointer z-10 outline-none"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Pill indicators overlay */}
              {getProjectImages(selectedProject).length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/5">
                  {getProjectImages(selectedProject).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeImgIdx ? 'w-4 bg-violet-400' : 'w-1.5 bg-zinc-500 hover:bg-zinc-300'
                      }`}
                      title={`Go to image ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Filmstrip thumbnails navigation */}
            {getProjectImages(selectedProject).length > 1 && (
              <div className="px-6 pt-3 pb-1 border-b border-violet-950/20 flex gap-2 overflow-x-auto justify-start select-none no-scrollbar">
                {getProjectImages(selectedProject).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative w-16 h-10 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all duration-200 cursor-pointer ${
                      idx === activeImgIdx ? 'border-violet-500 scale-102 shadow-[0_0_12px_rgba(139,92,246,0.35)]' : 'border-zinc-850 opacity-55 hover:opacity-100 hover:scale-[1.01]'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt="" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Information specifications sheet */}
            <div className="p-6 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-[#a78bfa] font-extrabold uppercase">{selectedProject.badge}</span>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-black uppercase tracking-tight text-white">{selectedProject.title}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-[10px] font-mono font-bold text-violet-300 uppercase">
                  {selectedProject.category}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">{selectedProject.description}</p>
              
              {/* Deliverable scopes check items lists */}
              <div className="pt-2">
                <h5 className="text-[10px] font-mono uppercase tracking-widest text-violet-400 font-extrabold mb-2.5">Production Deliverables</h5>
                <ul className="space-y-1.5">
                  {selectedProject.scope?.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10b981] flex-shrink-0" />
                      <span className="text-xs text-zinc-300 font-medium font-sans">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic Share Feature */}
              <div className="pt-4 border-t border-[#130b35]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#07041a]/50 p-3 rounded-xl border border-violet-500/10">
                <div className="flex items-center gap-2 text-violet-400">
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono uppercase tracking-widest font-extrabold">Share Project</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Twitter / X */}
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      `Check out this spectacular project: "${selectedProject.title}" by @MAGICCreative! 🚀`
                    )}&url=${encodeURIComponent(
                      `${window.location.origin}?project=${selectedProject.id}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all"
                    title="Share on X (Twitter)"
                  >
                    <Twitter className="w-3 h-3 text-violet-400" />
                    <span>X</span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      `${window.location.origin}?project=${selectedProject.id}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all"
                    title="Share on LinkedIn"
                  >
                    <Linkedin className="w-3 h-3 text-violet-400" />
                    <span>LinkedIn</span>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `Check out this spectacular project: "${selectedProject.title}" by MAGIC Creative Studio! 🚀 ${window.location.origin}?project=${selectedProject.id}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all"
                    title="Share on WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-violet-400" />
                    <span>WhatsApp</span>
                  </a>

                  {/* Copy Link Button */}
                  <button
                    onClick={() => {
                      const shareUrl = `${window.location.origin}?project=${selectedProject.id}`;
                      navigator.clipboard.writeText(shareUrl).then(() => {
                        setCopiedProjectId(selectedProject.id);
                        setTimeout(() => setCopiedProjectId(null), 2000);
                      });
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all cursor-pointer"
                    title="Copy direct share Link"
                  >
                    {copiedProjectId === selectedProject.id ? (
                      <>
                        <Check className="w-3 h-3 text-teal-400 animate-pulse" />
                        <span className="text-teal-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-violet-400" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-[#130b35] flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-1.5 items-center">
                  <span className="text-[9px] font-mono text-zinc-500 font-bold uppercase mr-1">Tonalities:</span>
                  {selectedProject.colors?.map((col: string, idx: number) => (
                    <span 
                      key={idx} 
                      className="w-4 h-4 rounded-full border border-white/10" 
                      style={{ backgroundColor: col }}
                      title={col}
                    ></span>
                  ))}
                </div>

                <div className="flex items-center w-full sm:w-auto justify-between sm:justify-start gap-2.5">
                  <button 
                    onClick={() => {
                      setBriefService(selectedProject.category.includes('Video') ? 'Video Editing' : 'Graphic Design');
                      setBriefDesc(`Build a brand campaign inspired by the ${selectedProject.title} project.`);
                      handleCloseProject();
                      const el = document.getElementById('ai-generator');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-[11px] font-extrabold uppercase tracking-wider text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Build AI Concept Like This</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* FULL-SCREEN THEATER CAROUSEL */}
      {fullScreenTheater && (
        <div className="fixed inset-0 z-[100] bg-black/98 flex flex-col justify-between p-4 sm:p-6 animate-fade-in select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-zinc-900 pb-4">
            <div className="flex items-center gap-3.5">
              {/* Return arrow button */}
              <button 
                onClick={() => setFullScreenTheater(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-[11px] font-bold text-zinc-350 hover:text-white hover:border-zinc-750 cursor-pointer transition-all outline-none"
                title="Return to details sheet"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-violet-400" />
                <span className="hidden sm:inline">Return to Details</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-[10px] font-mono font-bold text-violet-100 uppercase">
                  {selectedProject.category}
                </span>
                <h4 className="text-xs sm:text-sm md:text-base font-black uppercase tracking-tight text-white leading-none">
                  {selectedProject.title}
                </h4>
              </div>
            </div>
            
            {/* Close Theater and slide index indicators */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-zinc-400 font-bold hidden md:inline">
                IMAGE {activeImgIdx + 1} OF {getProjectImages(selectedProject).length}
              </span>
              <button 
                onClick={() => setFullScreenTheater(false)}
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-all outline-none hover:border-zinc-700"
                title="Exit Full-Screen"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Central Frame Showcase Content */}
          <div className="flex-grow flex items-center justify-center relative my-4">
            {/* Prev arrow */}
            {getProjectImages(selectedProject).length > 1 && (
              <button
                onClick={() => setActiveImgIdx((prev) => (prev - 1 + getProjectImages(selectedProject).length) % getProjectImages(selectedProject).length)}
                className="absolute left-2 sm:left-4 z-10 w-12 h-12 rounded-full bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer outline-none"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Immersive Image Display Frame */}
            <div className="max-w-5xl max-h-[70vh] w-full h-full flex items-center justify-center relative p-1 rounded-2xl bg-zinc-950/20 border border-zinc-900/50 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImgIdx}
                  src={getProjectImages(selectedProject)[activeImgIdx]} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-contain rounded-xl shadow-2xl selection:bg-transparent"
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                />
              </AnimatePresence>
            </div>

            {/* Next arrow */}
            {getProjectImages(selectedProject).length > 1 && (
              <button
                onClick={() => setActiveImgIdx((prev) => (prev + 1) % getProjectImages(selectedProject).length)}
                className="absolute right-2 sm:right-4 z-10 w-12 h-12 rounded-full bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer outline-none"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Footer Navigation Strip */}
          <div className="flex flex-col items-center gap-4 border-t border-zinc-900 pt-4">
            {/* Filmstrip inside deep theater */}
            <div className="flex gap-2.5 overflow-x-auto justify-center max-w-full px-4 no-scrollbar">
              {getProjectImages(selectedProject).map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-16 sm:w-20 h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                    idx === activeImgIdx ? 'border-violet-500 scale-102 ring-2 ring-violet-500/25' : 'border-zinc-800 opacity-45 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={img} 
                    alt="" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest text-center">
              Use visual controls or keyboard arrows to browse | Esc to close
            </p>
          </div>
        </div>
      )}
    </>
  );
};
