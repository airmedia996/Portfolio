import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Server, 
  Layers, 
  HardDrive, 
  Download, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  CreditCard, 
  X, 
  Check, 
  Sliders, 
  Search, 
  Star,
  Activity,
  User,
  ExternalLink
} from 'lucide-react';

interface Asset {
  id: string;
  title: string;
  category: string;
  size: string;
  downloads: string;
  rating: number;
  previewUrl: string;
}

const FREE_ASSETS: Asset[] = [
  {
    id: 'asset-1',
    title: 'Neon Cyberpunk 3D Mockup Suite',
    category: '3D Mockups',
    size: '1.2 GB',
    downloads: '12.4k',
    rating: 4.9,
    previewUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=85'
  },
  {
    id: 'asset-2',
    title: 'Cinematic Cinematic LUTs Color Grading Presets',
    category: 'Video Presets',
    size: '240 MB',
    downloads: '8.1k',
    rating: 4.8,
    previewUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=400&q=85'
  },
  {
    id: 'asset-3',
    title: 'Minimalist Editorial Brand Identity Guideline',
    category: 'Vector Templates',
    size: '85 MB',
    downloads: '5.2k',
    rating: 5.0,
    previewUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=400&q=85'
  },
  {
    id: 'asset-4',
    title: 'High-Density Framer Motion UI Components Pack',
    category: 'Web Templates',
    size: '42 MB',
    downloads: '9.8k',
    rating: 4.9,
    previewUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=85'
  },
  {
    id: 'asset-5',
    title: 'Abstract Organic Liquid Glass 3D Textures',
    category: 'Textures & 3D',
    size: '3.4 GB',
    downloads: '15.2k',
    rating: 4.9,
    previewUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=85'
  },
  {
    id: 'asset-6',
    title: 'Luxury Serif & Grotesk Display Font Duo',
    category: 'Typography',
    size: '18 MB',
    downloads: '3.9k',
    rating: 4.7,
    previewUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=400&q=85'
  }
];

export const PremiumSubscription: React.FC = () => {
  // Subscription parameters state
  const [nodes, setNodes] = useState<number>(4); // compute nodes: 1 - 16
  const [vaultSize, setVaultSize] = useState<number>(100); // Storage size in GB: 50 to 1000
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [isPriority, setIsPriority] = useState<boolean>(true);

  // Subscription state simulation
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [cardName, setCardName] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCVC, setCardCVC] = useState<string>('');
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [downloadNotifications, setDownloadNotifications] = useState<string[]>([]);
  const [assetSearchQuery, setAssetSearchQuery] = useState<string>('');

  // Pricing calculation metrics
  const nodeBasePrice = 12; // $12 per node per month
  const storageBasePrice = 0.15; // $0.15 per GB per month
  const priorityAddonPrice = 25; // $25 flat fee per month

  const monthlyTotal = (nodes * nodeBasePrice) + (vaultSize * storageBasePrice) + (isPriority ? priorityAddonPrice : 0);
  const finalPrice = billingCycle === 'monthly' ? monthlyTotal : Math.round(monthlyTotal * 0.8 * 12); // 20% discount for annual

  // Triggering visual download simulation
  const triggerDownload = (assetTitle: string) => {
    if (!isSubscribed) {
      setShowCheckoutModal(true);
      return;
    }
    const id = Date.now().toString();
    setDownloadNotifications(prev => [...prev, `Downloading "${assetTitle}"... Completed!`]);
    setTimeout(() => {
      setDownloadNotifications(prev => prev.filter((_, idx) => idx !== 0));
    }, 4000);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowCheckoutModal(false);
      setIsSubscribed(true);
    }, 1800);
  };

  const cancelSubscription = () => {
    setIsSubscribed(false);
    setCardName('');
    setCardNumber('');
    setCardExpiry('');
    setCardCVC('');
  };

  return (
    <section id="premium-server" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-purple-950/40 relative">
      {/* Decorative Blur Background Graphics */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-15%] w-[400px] h-[400px] rounded-full bg-fuchsia-600/5 blur-[140px] pointer-events-none"></div>

      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
          <Server className="w-3.5 h-3.5 text-fuchsia-400" />
          <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400 font-extrabold">STUDIO DEPLOYMENT</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
          Dedicated Render Server & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500">Free Asset Vault</span>
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 mx-auto mt-4 rounded-full"></div>
        <p className="text-zinc-400 text-xs sm:text-sm mt-4 leading-relaxed">
          Unlock supreme performance for your campaign visual exports. Provision a dedicated high-compute server node and gain infinite <strong>FREE access</strong> to our vault of curated licensed production templates, fonts, video LUTs and 3D mockups.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE SERVER CALCULATOR & CONFIGURATOR */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="glass-panel border border-violet-500/15 rounded-3xl p-6 sm:p-8 bg-[#0b0523]/90 shadow-[0_0_50px_rgba(139,92,246,0.02)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/5 blur-[60px] pointer-events-none rounded-full"></div>
            
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                <Sliders className="w-4.5 h-4.5 text-violet-400" />
                <span>Node Configurator</span>
              </h3>
              
              {/* Billing Cycle Switch */}
              <div className="flex bg-[#030112] p-1 rounded-full border border-violet-950/80">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase transition-all cursor-pointer ${
                    billingCycle === 'monthly'
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-550 hover:text-zinc-250'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase transition-all cursor-pointer flex items-center gap-1 ${
                    billingCycle === 'yearly'
                      ? 'bg-fuchsia-600 text-white'
                      : 'text-zinc-550 hover:text-zinc-250'
                  }`}
                >
                  <span>Yearly</span>
                  <span className="text-[8px] bg-white text-fuchsia-600 px-1 rounded-md font-sans scale-90">-20%</span>
                </button>
              </div>
            </div>

            {/* SLIDER 1: Compute Nodes */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-xs uppercase font-bold text-violet-300 font-mono tracking-wider flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-violet-400" />
                    <span>Active Render Nodes</span>
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-sans mt-0.5">Determines concurrent image and video frame generation lanes.</p>
                </div>
                <span className="text-lg font-mono font-black text-white">{nodes} Core {nodes === 1 ? 'Node' : 'Nodes'}</span>
              </div>
              <input
                type="range"
                min={1}
                max={16}
                value={nodes}
                onChange={(e) => setNodes(Number(e.target.value))}
                className="w-full h-1.5 bg-[#030011] rounded-lg appearance-none cursor-pointer accent-violet-500 border border-violet-900/30"
              />
              <div className="flex justify-between text-[9px] font-mono text-zinc-600 font-bold">
                <span>1 CORE (LITE)</span>
                <span>8 CORES (STANDARD)</span>
                <span>16 CORES (SUPREME)</span>
              </div>
            </div>

            {/* SLIDER 2: Vault Cloud Storage */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-xs uppercase font-bold text-violet-300 font-mono tracking-wider flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>Secure Cloud Vault Storage</span>
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-sans mt-0.5">Private cloud vault allocated for saved project binaries.</p>
                </div>
                <span className="text-lg font-mono font-black text-white">{vaultSize} GB</span>
              </div>
              <input
                type="range"
                min={50}
                max={1000}
                step={50}
                value={vaultSize}
                onChange={(e) => setVaultSize(Number(e.target.value))}
                className="w-full h-1.5 bg-[#030011] rounded-lg appearance-none cursor-pointer accent-fuchsia-500 border border-violet-900/30"
              />
              <div className="flex justify-between text-[9px] font-mono text-zinc-600 font-bold">
                <span>50 GB</span>
                <span>500 GB</span>
                <span>1 TB (1000 GB)</span>
              </div>
            </div>

            {/* SWITCH: Priority Network Line */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-violet-950/15 border border-violet-900/30 mb-8">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0 animate-pulse" />
                <div>
                  <h5 className="text-xs font-mono uppercase font-black text-white flex items-center gap-1.5">
                    <span>Priority Rendering Pipeline</span>
                    <span className="text-[8px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1 py-0.2 rounded font-sans uppercase font-bold">ULTRA</span>
                  </h5>
                  <p className="text-[10px] text-zinc-400 leading-normal font-sans mt-0.5">Bypass public queues, utilizing high-bandwidth direct studio pipelines.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPriority(!isPriority)}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer outline-none border border-violet-950 ${
                  isPriority ? 'bg-violet-600' : 'bg-[#030112]'
                }`}
              >
                <span className={`absolute top-0.5 left-0.5 bg-white w-4.5 h-4.5 rounded-full transition-transform shadow ${
                  isPriority ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* PRICE SUMMARY CARD */}
            <div className="p-6 rounded-2xl border border-violet-500/20 bg-[#030013]/90 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500"></div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-violet-400 font-bold">CALCULATED RATE</span>
                  <h4 className="text-xs uppercase font-black text-zinc-400 mt-0.5">Dedicated Server Subscription</h4>
                </div>
                <div className="text-right">
                  <div className="flex items-baseline gap-1 justify-end">
                    <span className="text-2xl font-mono font-black text-white">${finalPrice}</span>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  {billingCycle === 'yearly' && (
                    <span className="text-[9px] font-mono text-fuchsia-400 uppercase font-black">SAVE 20% ANNUALLY</span>
                  )}
                </div>
              </div>

              {/* Server specs quick summary list */}
              <div className="space-y-1.5 border-t border-violet-950/50 pt-3 mb-5 text-[11px] text-zinc-400 font-sans">
                <div className="flex justify-between">
                  <span className="text-zinc-550">Active rendering cluster nodes:</span>
                  <span className="font-mono text-white font-semibold">{nodes} CPU-Cores</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-550">Cloud vault capacity block:</span>
                  <span className="font-mono text-white font-semibold">{vaultSize} GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-550">Pipeline queuing queue:</span>
                  <span className="font-mono text-white font-semibold">{isPriority ? 'Priority Studio Lane' : 'Standard Share Lane'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-550">Infinite licensed vault assets:</span>
                  <span className="font-mono text-fuchsia-400 font-black uppercase flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> FREE UNLOCKED
                  </span>
                </div>
              </div>

              {/* SUBSCRIBE BUTTON TRIGGER */}
              {isSubscribed ? (
                <div className="space-y-2">
                  <div className="w-full py-3.5 rounded-xl text-xs font-mono font-black uppercase bg-emerald-950/20 border border-emerald-500/35 text-emerald-400 tracking-wider flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 animate-bounce" />
                    <span>Premium Server Active</span>
                  </div>
                  <button
                    onClick={cancelSubscription}
                    className="w-full text-center text-[10px] font-mono uppercase tracking-wider text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    Terminate Subscription Node
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full py-3.5 rounded-xl text-xs font-mono font-black uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 hover:opacity-95 shadow-xl shadow-violet-500/10 cursor-pointer flex items-center justify-center gap-2 group"
                >
                  <span>Provision Server Node</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </button>
              )}

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: THE FREE PREMIUM ASSET VAULT */}
        <div className="lg:col-span-7 h-full flex flex-col justify-between text-left space-y-6">
          <div className="glass-panel border border-violet-500/15 rounded-3xl p-6 sm:p-8 bg-[#0a0521]/90 shadow-[0_0_50px_rgba(139,92,246,0.02)] relative overflow-hidden flex-1">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <Star className="w-4.5 h-4.5 text-fuchsia-400 animate-pulse" />
                  <span>Free Premium Asset Vault</span>
                </h3>
                <p className="text-[10px] text-zinc-500 font-sans mt-0.5">
                  Curated studio files fully unlocked for active server subscribers.
                </p>
              </div>

              {/* SEARCH INPUT */}
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-600" />
                <input
                  type="text"
                  placeholder="Filter vault files..."
                  value={assetSearchQuery}
                  onChange={(e) => setAssetSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-full border border-violet-950/80 bg-[#030011]/90 focus:border-violet-500 text-xs text-white placeholder-zinc-700 outline-none transition-all"
                />
              </div>
            </div>

            {/* ASSETS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FREE_ASSETS.filter(a => 
                assetSearchQuery === '' || 
                a.title.toLowerCase().includes(assetSearchQuery.toLowerCase()) || 
                a.category.toLowerCase().includes(assetSearchQuery.toLowerCase())
              ).map((asset) => (
                <div 
                  key={asset.id} 
                  className="group rounded-2xl overflow-hidden border border-violet-500/10 bg-[#030011]/60 hover:border-violet-500/35 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-28 bg-zinc-950 overflow-hidden">
                    <img 
                      src={asset.previewUrl} 
                      alt={asset.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030011] via-[#030011]/30 to-transparent"></div>
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 border border-violet-500/15 text-[8px] font-mono font-black uppercase text-violet-300">
                      {asset.category}
                    </span>
                    <span className="absolute bottom-2.5 right-3 text-[9px] font-mono text-zinc-500 font-bold">
                      {asset.size}
                    </span>
                  </div>

                  <div className="p-4 text-left flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black uppercase text-white tracking-tight leading-snug line-clamp-1 group-hover:text-violet-400 transition-colors">
                        {asset.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-1.5 text-[9px] font-mono text-zinc-500">
                        <span>Rating: <strong className="text-fuchsia-400 font-bold">{asset.rating} ★</strong></span>
                        <span>•</span>
                        <span>DLs: {asset.downloads}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => triggerDownload(asset.title)}
                      className={`w-full mt-3 py-2 rounded-xl border text-[10px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        isSubscribed 
                          ? 'bg-violet-950/20 border-violet-500/30 hover:bg-violet-600 hover:text-white text-violet-300' 
                          : 'bg-[#ec4899]/10 border-[#ec4899]/30 text-[#ec4899] hover:bg-[#ec4899] hover:text-white'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isSubscribed ? 'Free Instant Download' : 'Unlock With Premium'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* SERVER GRAPH PANEL: SHOW ONLY WHEN ACTIVE */}
            {isSubscribed && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 p-4 rounded-2xl bg-violet-950/15 border border-violet-500/15 flex items-center justify-between gap-6 overflow-hidden text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <Activity className="w-8 h-8 text-emerald-400 animate-pulse" />
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-[#0d0728] animate-ping" />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-mono uppercase font-black text-white tracking-wide">Dedicated Server Cluster Node Info</h5>
                    <p className="text-[9px] text-zinc-400 font-sans mt-0.5">CPU Core Load: 12.4% | Ping: 18ms latency | Frame Export Sync: Operational</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold uppercase">ONLINE</span>
                </div>
              </motion.div>
            )}

          </div>
        </div>

      </div>

      {/* FLOAT NOTIFICATION SYSTEM */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
        <AnimatePresence>
          {downloadNotifications.map((notif, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 20 }}
              className="p-4 rounded-xl border border-emerald-500/30 bg-[#041208]/90 text-left flex gap-3 items-center pointer-events-auto shadow-2xl shadow-emerald-950/20"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-white">{notif}</p>
                <p className="text-[9px] text-zinc-500 font-mono">FILE INJECTED INTO DOWNLOADS PORTAL</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* PREMIUM CHECKOUT SECURE MODAL */}
      <AnimatePresence>
        {showCheckoutModal && (
          <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-panel border border-violet-500/20 bg-[#09041d]/95 p-6 sm:p-8 rounded-3xl w-full max-w-md relative text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-violet-950/40 text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[8px] font-mono uppercase tracking-widest text-violet-400 font-bold">SSL ENCRYPTED</span>
                  <h3 className="text-base font-black uppercase text-white tracking-tight">Activate Premium Server</h3>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/10 mb-6">
                <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold mb-1">
                  <span>Selected Node Cluster Setup:</span>
                  <span className="text-white font-mono">{nodes} Core Nodes</span>
                </div>
                <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold mb-1">
                  <span>Cloud Vault Allocation Size:</span>
                  <span className="text-white font-mono">{vaultSize} GB</span>
                </div>
                <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
                  <span>Free Premium Asset Vault Access:</span>
                  <span className="text-emerald-400 font-bold uppercase">Fully Unlocked</span>
                </div>
                <div className="border-t border-violet-950/60 mt-2.5 pt-2 flex justify-between items-baseline">
                  <span className="text-xs font-bold text-white uppercase font-mono">Subscription Price:</span>
                  <span className="text-lg font-mono font-black text-white">${finalPrice} <span className="text-[10px] font-normal text-zinc-500 uppercase">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span></span>
                </div>
              </div>

              {/* SIMULATED CARD PAYMENT FORM */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-violet-300 font-mono tracking-wider mb-1.5">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexis Carter"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#030012]/80 focus:border-violet-500 text-xs sm:text-sm text-white placeholder-zinc-700 outline-none transition-all font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-violet-300 font-mono tracking-wider mb-1.5">Credit Card Number</label>
                  <input
                    type="text"
                    required
                    maxLength={19}
                    placeholder="xxxx xxxx xxxx xxxx"
                    value={cardNumber}
                    onChange={(e) => {
                      // Formatting as card grouping
                      const val = e.target.value.replace(/\D/g, '').match(/.{1,4}/g)?.join(' ') || '';
                      setCardNumber(val);
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#030012]/80 focus:border-violet-500 text-xs sm:text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-violet-300 font-mono tracking-wider mb-1.5">Expiry Date</label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.length > 2) val = `${val.substring(0, 2)}/${val.substring(2, 4)}`;
                        setCardExpiry(val);
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#030012]/80 focus:border-violet-500 text-xs sm:text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-violet-300 font-mono tracking-wider mb-1.5">Secure CVC</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      placeholder="•••"
                      value={cardCVC}
                      onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#030012]/80 focus:border-violet-500 text-xs sm:text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono text-center"
                    />
                  </div>
                </div>

                <p className="text-[10px] text-zinc-500 leading-normal font-sans">
                  Demo Security: This secure Stripe simulator uses client-side state mapping with no direct financial transaction routing. Secure sandbox environment.
                </p>

                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full py-3.5 mt-2 rounded-xl text-xs font-mono font-black uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 hover:opacity-95 disabled:opacity-55 cursor-pointer flex items-center justify-center gap-2 shadow-xl"
                >
                  {isProcessingPayment ? (
                    <>
                      <motion.span 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                        className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>VALIDATING CREDENTIALS...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4.5 h-4.5 text-white" />
                      <span>SECURE DEPLOYMENT</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
