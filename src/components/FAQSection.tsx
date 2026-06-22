import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles, Search, X, MessageSquare, ArrowRight, Check } from 'lucide-react';

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 'specialties',
    category: 'Services',
    question: 'What professional design and production assets do you specialize in?',
    answer: 'We deliver exceptional creative assets across two core disciplines: Brand-enhancing graphic systems (identity guidelines, high-fidelity vector illustration, pitch deck strategies, print/packaging systems, social campaigns) and advanced video post-production (futuristic motion design, visual effects, editing, dynamic sound synthesis, cinematic color grading, and commercial assets).'
  },
  {
    id: 'ai-accelerator',
    category: 'AI Sandboxing',
    question: 'How does the interactive AI Concept Sandbox work?',
    answer: 'Our proprietary AI analysis tool acts as a powerful sandbox to kickstart your creative formulation! By supplying custom service tags, core campaign direction, and specifying the overall atmospheric tone, our engine generates comprehensive design concepts and high-impact structural briefs that instantly clarify creative paths and outline perfect starter themes.'
  },
  {
    id: 'turnaround',
    category: 'Pricing & Process',
    question: 'What is your typical turnaround time for custom creative proposals?',
    answer: 'General digital identities and core visual guidelines usually require 3-5 business days of targeted ideation and design. Full corporate identity manuals, complex website conceptual prototypes, or premium post-production motion graphics sequences typically span 7-14 business days, depending on active client iterations.'
  },
  {
    id: 'native-files',
    category: 'Pricing & Process',
    question: 'Do you supply raw layered source files after project finalization?',
    answer: 'Yes, absolutely! Transparency and flexibility are at the core of our partnerships. Upon concluding final approvals and finishing settlements, you will receive pristine production exports alongside perfectly structured, raw working project source files (including layered Adobe Illustrator, Photoshop, Figma canvases, Premiere Pro, or After Effects project packages).'
  },
  {
    id: 'revision-policy',
    category: 'Pricing & Process',
    question: 'What is your revision policy to ensure optimal quality output?',
    answer: 'We design to exceed expectations. Standard design contracts incorporate up to three comprehensive rounds of meticulous review, edits, and adjustments based on detailed feedback loops. Should further polish or custom campaign additions be required, extra revisions are accommodated on simple transparent hourly consulting terms.'
  },
  {
    id: 'project-kickstart',
    category: 'Services',
    question: 'How do we kick off a premium custom project together?',
    answer: 'To lock in your creative session, utilize our live AI Concept Tool above to detail your requested tone, direction, and assets, then send a message via our direct contact channel below. Our executive production advisors will analyze your brief and reply with a definitive scope outline, clear visual roadmap, and pricing proposal in under 12 hours.'
  },
  {
    id: 'payment-milestones',
    category: 'Pricing & Process',
    question: 'What are your standard cooperation models and payment structures?',
    answer: 'We work on a secure milestone structure. Projects typically initiate with a standard 50% mobilization deposit, with the remaining balance due upon complete satisfaction and final sign-off. For long-term ongoing campaign retainers or monthly production contracts, customized flexible schedule pricing plans are available.'
  }
];

export const FAQSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Services', 'Pricing & Process', 'AI Sandboxing'];

  const filteredFaqs = faqData.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setActiveId(prevId => (prevId === id ? null : id));
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-violet-600/5 blur-[120px] pointer-events-none rounded-full"></div>
      
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-violet-400" />
          <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">TRANSPARENCY</span>
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tight text-white">Frequently Asked Questions</h2>
        <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl mx-auto">
          Equipping your brand decisions with complete structural planning, pricing pathways, and seamless collaboration outlines.
        </p>
      </div>

      {/* FILTER & SEARCH CONTROL TABS */}
      <div className="mb-8 space-y-4">
        {/* Search Input Box */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search questions or keyword answers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#07041a]/60 border border-violet-500/10 focus:border-violet-500/40 text-xs text-white placeholder-zinc-500 rounded-full py-3 pl-10 pr-10 focus:outline-none focus:ring-1 focus:ring-violet-500/20 transition-all font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Channel Badges */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 focus:outline-none focus:ring-2 focus:ring-violet-500/10 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                selectedCategory === category
                  ? 'bg-violet-600 border-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.25)]'
                  : 'bg-[#07041a] border-violet-950/40 text-zinc-450 hover:text-zinc-200 hover:border-violet-800/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ ITEMS LIST CONTAINER */}
      <div className="space-y-3.5">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => {
            const isOpen = activeId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-violet-500/30 bg-[#09051f]/80 shadow-[0_0_20px_rgba(139,92,246,0.08)]'
                    : 'border-violet-500/10 bg-[#07041a]/40 hover:border-violet-500/25 hover:bg-[#09051f]/45'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full flex items-center justify-between text-left px-5 sm:px-6 py-4.5 cursor-pointer select-none focus:outline-none"
                >
                  <div className="pr-4">
                    <span className="text-[8px] font-mono uppercase tracking-widest text-violet-400 font-bold bg-violet-950/30 border border-violet-500/10 px-2 py-0.5 rounded-full">
                      {faq.category}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black uppercase text-white tracking-tight mt-2.5 leading-snug">
                      {faq.question}
                    </h4>
                  </div>
                  <div className={`p-1.5 rounded-full bg-violet-950/20 border border-violet-500/20 text-violet-300 transition-transform duration-300 flex-shrink-0 ${
                    isOpen ? 'rotate-180 bg-violet-600 text-white border-violet-400' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4 text-inherit" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans border-t border-violet-950/20">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-12 border border-violet-500/10 bg-[#07041a]/20 rounded-2xl">
            <p className="text-xs text-zinc-500">No matching questions or guidelines found.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-[10px] font-mono uppercase tracking-wider text-violet-400 hover:text-violet-300 underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* FOOTER CALLOUT */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-violet-950/25 to-violet-900/10 p-4 rounded-xl border border-violet-500/10 max-w-2xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div className="text-left">
            <h5 className="text-[10px] font-mono uppercase tracking-widest font-black text-white">Have a highly tailored query?</h5>
            <p className="text-[10px] text-zinc-400 font-sans">Our primary communications desk is ready to organize technical briefs.</p>
          </div>
        </div>
        <a 
          href="#contact"
          className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] hover:text-white flex items-center gap-1.5 transition-all text-xs font-bold"
        >
          <span>Submit Direct Brief</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
