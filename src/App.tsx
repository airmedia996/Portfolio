import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Palette,
  Video,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  Star,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Zap,
  DollarSign,
  TrendingUp,
  Award,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  Layers,
  Sliders,
  X,
  Menu,
  Send,
  Loader2,
  ExternalLink,
  Check,
  Rocket,
  Maximize2,
  Minimize2,
  Share2,
  Twitter,
  Linkedin,
  MessageCircle,
  Copy,
  BookOpen,
  Clock,
  Calendar,
  Search,
  User
} from 'lucide-react';

import { McsLogo } from './components/McsLogo';
import { ProjectCard } from './components/ProjectCard';
import { ProjectShowcaseModal } from './components/ProjectShowcaseModal';
import { FAQSection } from './components/FAQSection';
import { PremiumSubscription } from './components/PremiumSubscription';


// Framer Motion staggered grid entrance variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      type: "spring", 
      stiffness: 120, 
      damping: 18,
      mass: 0.8
    } 
  }
};

const briefContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.04
    }
  }
};

const briefItemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
      mass: 0.7
    }
  }
};

const blogContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.02
    }
  }
};

const blogItemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 15,
      mass: 0.6
    }
  }
};

// Static helper function to deliver high-quality, relevant image collections for each premium portfolio item
export function getProjectImages(project: any): string[] {
  if (!project) return [];
  const mainImg = project.img;
  
  switch (project.id) {
    case "jimmis-kitchen":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop"
      ];
    case "krito-food":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800&auto=format&fit=crop"
      ];
    case "big-drip-burger":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&auto=format&fit=crop"
      ];
    case "nescafe-espresso":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop"
      ];
    case "jeep-campaign":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop"
      ];
    case "lemon-juice-can":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop"
      ];
    case "eggs-curry-ui":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop"
      ];
    case "mcs-logo":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=800&auto=format&fit=crop"
      ];
    case "chop-smile":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop"
      ];
    case "deebel-delight":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
      ];
    case "crave-corner":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?q=80&w=800&auto=format&fit=crop"
      ];
    case "dagz-menu":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
      ];
    case "gurman-cafe":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop"
      ];
    case "cuginiz-pizza":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=800&auto=format&fit=crop"
      ];
    case "edunova-poster":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop"
      ];
    case "primo-milk":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop"
      ];
    case "hoodie-fashion":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=800&auto=format&fit=crop"
      ];
    case "cyberpunk-music-video":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop"
      ];
    case "ethereal-cinematography":
      return [
        mainImg,
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800&auto=format&fit=crop"
      ];
    default:
      return [
        mainImg,
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=800&auto=format&fit=crop"
      ];
  }
}

export default function App() {
  // Website loading screen states
  const [siteLoading, setSiteLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);

  useEffect(() => {
    let currentPercent = 0;
    const interval = setInterval(() => {
      // Smooth dynamic speed iteration
      const increment = Math.floor(Math.random() * 6) + 3;
      currentPercent = Math.min(currentPercent + increment, 100);
      setLoadPercent(currentPercent);
      if (currentPercent >= 100) {
        clearInterval(interval);
        const timeout = setTimeout(() => {
          setSiteLoading(false);
        }, 400);
        return () => clearTimeout(timeout);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const getLoaderSub = (percent: number) => {
    if (percent < 25) return "Loading brand color palettes...";
    if (percent < 50) return "Compiling premium vectors & catalog cards...";
    if (percent < 75) return "Syncing interactive spring simulation parameters...";
    if (percent < 95) return "Configuring safe dark mode atmosphere...";
    return "Ready to launch!";
  };

  // Navigation active tab
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Project Filter
  const [projectFilter, setProjectFilter] = useState('all');
  const [visibleProjectsCount, setVisibleProjectsCount] = useState(6);

  useEffect(() => {
    setVisibleProjectsCount(6);
  }, [projectFilter]);

  // Interactive Blog filter/search states
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [blogSelectedCategory, setBlogSelectedCategory] = useState('All');

  // Video timeline play simulator state
  const [isTimelinePlaying, setIsTimelinePlaying] = useState(false);
  const [timelineProgress, setTimelineProgress] = useState(35);
  const timelineIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Testimonials custom slider
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Project preview modal
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);
  const [fullScreenTheater, setFullScreenTheater] = useState<boolean>(false);
  const [copiedProjectId, setCopiedProjectId] = useState<string | null>(null);

  // Blog preview modal
  const [selectedBlogPost, setSelectedBlogPost] = useState<any | null>(null);

  // Deep history routing helpers to allow hardware back button / swipe gestures to exit detail views
  const handleOpenProject = (project: any) => {
    setSelectedProject(project);
    setActiveImgIdx(0);
    const currentSearch = new URLSearchParams(window.location.search);
    currentSearch.set('project', project.id);
    window.history.pushState({ type: 'project-detail', id: project.id }, '', `${window.location.pathname}?${currentSearch.toString()}${window.location.hash}`);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    setFullScreenTheater(false);
    const currentSearch = new URLSearchParams(window.location.search);
    if (currentSearch.has('project')) {
      currentSearch.delete('project');
      const searchStr = currentSearch.toString();
      const newUrl = window.location.pathname + (searchStr ? '?' + searchStr : '') + window.location.hash;
      window.history.pushState({ type: 'home' }, '', newUrl);
    }
  };

  const handleOpenBlogPost = (post: any) => {
    setSelectedBlogPost(post);
    const currentSearch = new URLSearchParams(window.location.search);
    currentSearch.set('blog', post.id);
    window.history.pushState({ type: 'blog-detail', id: post.id }, '', `${window.location.pathname}?${currentSearch.toString()}${window.location.hash}`);
  };

  const handleCloseBlogPost = () => {
    setSelectedBlogPost(null);
    const currentSearch = new URLSearchParams(window.location.search);
    if (currentSearch.has('blog')) {
      currentSearch.delete('blog');
      const searchStr = currentSearch.toString();
      const newUrl = window.location.pathname + (searchStr ? '?' + searchStr : '') + window.location.hash;
      window.history.pushState({ type: 'home' }, '', newUrl);
    }
  };

  // Intercept standard popstate (mobile swipe-back / browser back) of detailed views
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (selectedProject) {
        setSelectedProject(null);
        setFullScreenTheater(false);
      }
      if (selectedBlogPost) {
        setSelectedBlogPost(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [selectedProject, selectedBlogPost]);

  // Auto-reset index and exit theater mode when selected project changes
  useEffect(() => {
    setActiveImgIdx(0);
    setFullScreenTheater(false);
  }, [selectedProject]);

  // Close mobile navigation menu on screen resize to desktop sizes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Synchronized keyboard navigation for the carousel and theater mode
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const projectImages = getProjectImages(selectedProject);
      if (projectImages.length === 0) return;

      if (e.key === 'ArrowRight') {
        setActiveImgIdx((prev) => (prev + 1) % projectImages.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImgIdx((prev) => (prev - 1 + projectImages.length) % projectImages.length);
      } else if (e.key === 'Escape') {
        if (fullScreenTheater) {
          setFullScreenTheater(false);
        } else {
          handleCloseProject();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, fullScreenTheater]);

  // AI Brief generator form states
  const [briefService, setBriefService] = useState('Graphic Design');
  const [briefBrand, setBriefBrand] = useState('');
  const [briefAudience, setBriefAudience] = useState('');
  const [briefDesc, setBriefDesc] = useState('');
  const [isGeneratingBrief, setIsGeneratingBrief] = useState(false);
  const [briefResult, setBriefResult] = useState<any | null>(null);
  const [briefLoadingStep, setBriefLoadingStep] = useState(0);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSubmittingState, setContactSubmittingState] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Scroll Progress Tracker State
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const percent = (window.scrollY / scrollHeight) * 100;
        setScrollProgress(percent);
      }
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Timeline scrubber physics simulation
  useEffect(() => {
    if (isTimelinePlaying) {
      timelineIntervalRef.current = setInterval(() => {
        setTimelineProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 80);
    } else {
      if (timelineIntervalRef.current) clearInterval(timelineIntervalRef.current);
    }
    return () => {
      if (timelineIntervalRef.current) clearInterval(timelineIntervalRef.current);
    };
  }, [isTimelinePlaying]);

  // Loading steps animation text helper for AI Planner
  useEffect(() => {
    let stepInterval: NodeJS.Timeout;
    if (isGeneratingBrief) {
      stepInterval = setInterval(() => {
        setBriefLoadingStep((prev) => (prev < 3 ? prev + 1 : 0));
      }, 1500);
    }
    return () => clearInterval(stepInterval);
  }, [isGeneratingBrief]);

  const loadingTexts = [
    "Analyzing brand demographics and artistic tone...",
    "Engineering balanced violet/indigo color palettes...",
    "Formulating optimal creative deliverables and work phases...",
    "Compiling interactive campaign schedule with AI Co-Director..."
  ];

  // Submission handler for AI Brief Generator
  const handleGenerateBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefDesc.trim()) return;

    setIsGeneratingBrief(true);
    setBriefLoadingStep(0);
    setBriefResult(null);

    try {
      const response = await fetch('/api/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceType: briefService,
          projectDesc: briefDesc,
          brandName: briefBrand,
          targetAudience: briefAudience
        })
      });

      if (!response.ok) {
        throw new Error('Server returned error status');
      }

      const data = await response.json();
      setBriefResult(data);
    } catch (err) {
      console.error('API Error:', err);
      // Beautiful robust fallback in case of errors or offline mode
      setBriefResult({
        conceptTitle: `${briefBrand || 'Unbounded'} Visual Metamorphosis`,
        creativeConcept: `A bespoke design conceptualization that seamlessly addresses your request. Incorporates high-contrast magenta and purple lighting paired with strict minimalist structural geometry.`,
        suggestedColors: [
          { name: "Neon Violet", hex: "#8B5CF6", reason: "Encapsulates technological prestige and depth" },
          { name: "Laser Fuchsia", hex: "#D946EF", reason: "Adds modern vibrant high-energy accent points" },
          { name: "Void Black", hex: "#030013", reason: "Serves as the ultimate dark grounding canvas" }
        ],
        scopeOfWork: [
          "Curated typography sheets utilizing Space Grotesk",
          "Dynamic visual mockups for social feed alignment",
          "Comprehensive brand concept rules manual (PDF format)"
        ],
        aestheticStyle: "Cybernetic Glassmorphism",
        implementationTimeline: [
          { phase: "Phase 1: Visual Blueprint", duration: "3 Days" },
          { phase: "Phase 2: High-Fi Iterations", duration: "5 Days" },
          { phase: "Phase 3: Final File Handoff", duration: "2 Days" }
        ],
        estimatedTimeline: "Total Estimated Delivery: ~10 Business Days",
        magicDirectorQuote: "Your brand deserves maximum visual disruption. We are ready to make it impossible to ignore."
      });
    } finally {
      setIsGeneratingBrief(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    
    // Transition 1: Pulse/Submit Loading phase
    setContactSubmittingState('submitting');
    
    // Transition 2: Morphing success screen
    setTimeout(() => {
      setContactSubmittingState('success');
      
      // Hold success animation on the button to allow complete checkmark morphing before swapping the main container view
      setTimeout(() => {
        setContactSubmitted(true);
        setContactSubmittingState('idle'); // clear button status back to idle
      }, 1500);
      
    }, 1500);

    // Form resetting sequence matches global duration
    setTimeout(() => {
      setContactSubmitted(false);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    }, 7000);
  };

  const testimonials = [
    {
      stars: 5,
      quote: "Magic Creative Studio transformed our brand identity with outstanding creativity and professionalism. Their neon color science and typography choices perfectly resonated with our tech audience.",
      name: "Kwame Mensah",
      role: "CEO, Mensah Group",
      avatarPath: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      stars: 5,
      quote: "The video editing quality was exceptional and the turnaround time was super fast. Under intense deadlines, the animation cues and sound mastering were flawless. Highly recommended!",
      name: "Akosua Yeboah",
      role: "Marketing Manager",
      avatarPath: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const projectsData = [
    {
      id: "aura-cosmetic",
      title: "Aura Cosmetic Bottle Design",
      category: "Graphic Design",
      img: "/src/assets/images/cosmetic_bottle_1781943118996.jpg",
      badge: "COSMETIC BRANDING",
      description: "Super premium minimalist cosmetic glass bottle packaging. Beautiful translucent brown gradients showcasing upscale luxury liquid elixir design set against amber and sandstone background panels.",
      scope: ["Premium glass bottle modeling", "Luxury cosmetic typography packaging", "Ambient earthy lighting direction"],
      colors: ["#78350f", "#451a03", "#d97706"]
    },
    {
      id: "cyberpunk-astronaut",
      title: "Cosmic Wanderer Graphic Art",
      category: "Graphic Design",
      img: "/src/assets/images/cyberpunk_astronaut_1781943102228.jpg",
      badge: "CYBERPUNK ART",
      description: "Breathtaking cyberpunk visual artwork of an astronaut helmet reflecting vibrant neon highway vistas. Explores high contrast iridescent ultraviolet glow effects with intricate cybernetic helmet decals.",
      scope: ["Neon reflections textures design", "Sci-fi concept illustration mapping", "Ultraviolet futuristic grading"],
      colors: ["#ec4899", "#8b5cf6", "#0f172a"]
    },
    {
      id: "magic-hero-visual",
      title: "Enchanted World Key Visual",
      category: "Graphic Design",
      img: "/src/assets/images/magic_hero_visual_1781943084599.jpg",
      badge: "KEY VISUAL ART",
      description: "Sleek and imaginative magic portal advertisement concept. Features high-energy particles swirling around a floating arcane glyph glowing with brilliant turquoise and golden magic embers.",
      scope: ["Fantasy graphic composition mapping", "Dynamic magical particle effects tracing", "High dynamic range backlighting design"],
      colors: ["#0284c7", "#ca8a04", "#061f30"]
    },
    {
      id: "chef-goodness",
      title: "Chef Goodness Jollof Flyer",
      category: "Graphic Design",
      img: "/src/assets/images/chef_goodness_jollof_1782082831204.jpg",
      badge: "CULINARY FLYER",
      description: "A gorgeous, high-contrast promotional campaign poster for 'Chef Goodness'. Displays a steaming bowl of rich orange West African Jollof rice stacked with spicy, slow-roasted grilled chicken drumsticks and sweet peas, resting on a bold warm-yellow and dark-slate background motif.",
      scope: ["Professional culinary staging and lighting", "Dynamic steam overlay rendering", "Brand identity flyer layout design"],
      colors: ["#f59e0b", "#dc2626", "#09051e"]
    },
    {
      id: "jimmis-kitchen",
      title: "Jimmi's Kitchen Ad Campaign",
      category: "Graphic Design",
      img: "/src/assets/images/jimmis_kitchen_flyer_1781944990814.jpg",
      badge: "FOOD AD",
      description: "African culinary fusion advertisement for 'Jimmi's Kitchen'. Centered inside a premium deep forest chalkboard layout, with gold cursive titles showcasing smoked rich Jollof rice next to grilled beef, and aromatic fried rice with drumsticks.",
      scope: ["Commercial print flyer layout", "Custom gold calligraphy drafting", "Premium culinary photography direction"],
      colors: ["#14532d", "#ca8a04", "#7f1d1d"]
    },
    {
      id: "krito-food",
      title: "Krito's Roll-up Banner",
      category: "Graphic Design",
      img: "/src/assets/images/krito_food_banner_1781945009923.jpg",
      badge: "RESTAURANT LAUNCH",
      description: "Sleek launch campaign assets for 'Krito's Food' detailing juicy grilled wraps with high-impact flat 'NOW OPEN!' titles on modern cream bases paired with deep crimson menu index listings.",
      scope: ["Promotional banner grid sizing", "Sleek card index design", "High-contrast commercial typography layout"],
      colors: ["#7f1d1d", "#fef08a", "#0f172a"]
    },
    {
      id: "big-drip-burger",
      title: "Big Drip Burger Creative Ad",
      category: "Graphic Design",
      img: "/src/assets/images/big_drip_burger_ad_1781945028291.jpg",
      badge: "FAST FOOD PRINT",
      description: "Visual advert campaign portraying a colossal double-patty cheeseburger cascading with loaded cheddar cheese slices. Features high saturation bold typography overlays 'Big Drip, No Regrets' designed to trigger organic audience excitement.",
      scope: ["High-speed macro action shot capture", "Bold typography poster wrapping", "Dripping cheese color optimization"],
      colors: ["#ea580c", "#ca8a04", "#451a03"]
    },
    {
      id: "nescafe-espresso",
      title: "Nescafe Gold Commercial Poster",
      category: "Graphic Design",
      img: "/src/assets/images/nescafe_espresso_ad_1781945047856.jpg",
      badge: "COFFEE COMMERCIAL",
      description: "Dynamic explosive advertisement showing the premium Nescafe Gold Espresso glass jar wrapped inside curved mahogany wooden ribbons. Flying roasted coffee beans and splashes of fresh crema coffee bubble out in a warm ambient back-light scene.",
      scope: ["Gourmet coffee brand asset drafting", "Cinematic fluid dynamics lighting simulations", "Premium wood-texture curves mapping"],
      colors: ["#78350f", "#b45309", "#030013"]
    },
    {
      id: "jeep-campaign",
      title: "Jeep 'There's Only One' Print",
      category: "Graphic Design",
      img: "/src/assets/images/jeep_compass_ad_1781945063882.jpg",
      badge: "AUTOMOTIVE ADS",
      description: "Futuristic automotive ad campaign for a white luxury Jeep SUV, set inside a minimal light grey studio space backed with abstract bold geometric vector plates in deep red and delicate wavy mesh lines.",
      scope: ["Clean automotive studio layout rendering", "Bold editorial display serif typography", "Wavy vector wireframe layout structures"],
      colors: ["#b91c1c", "#1e293b", "#f8fafc"]
    },
    {
      id: "lemon-juice-can",
      title: "Origin Lemon Juice Packaging",
      category: "Graphic Design",
      img: "/src/assets/images/lemon_juice_can_ad_1781945080811.jpg",
      badge: "CAN PACKAGE DESIGN",
      description: "Crisp and refreshing print poster layout for 'Origin Lemon Juice'. Cool lime-green backdrop highlighting a metallic cylindrical can with ice-cold beverage condensation droplets, floating mint leaves, and a split fresh juicy lemon.",
      scope: ["Aluminum beverage mockups styling", "Ice water condensation matte rendering", "Zesty vibrant packaging identity elements"],
      colors: ["#4d7c0f", "#854d0e", "#d9f99d"]
    },
    {
      id: "eggs-curry-ui",
      title: "Eggs Curry App Interface Screen",
      category: "Graphic Design",
      img: "/src/assets/images/eggs_curry_ui_mockup_1781945099863.jpg",
      badge: "UI/UX DESIGN",
      description: "Contemporary fluid food application screen showcasing Eggs Curry. Features responsive dark floating bento structures displaying a gourmet bowl of hard-boiled eggs in yellow-brown gravy, framed with warm glassmorphic color glowing panels.",
      scope: ["Gourmet smartphone app dashboard", "Frosted glassmorphic panels modeling", "User interact buttons optimization"],
      colors: ["#2d1d0f", "#f43f5e", "#fda4af"]
    },
    {
      id: "mcs-logo",
      title: "MCS Brand Monogram Identity",
      category: "Branding",
      img: "/src/assets/images/mcs_star_logo_1781945118591.jpg",
      badge: "LOGO DESIGN",
      description: "A sleek signature emblem design for Magic Creative Studio 'MCS'. Features orbital gradient purple stars gliding around a bold towering white-to-violet typography monogram set on a luxury circular black badge structure.",
      scope: ["Gradient typographic vector layout", "Starlight orbital vector path layout", "Symmetrical responsive badge layouts"],
      colors: ["#090526", "#8b5cf6", "#ffffff"]
    },
    {
      id: "chop-smile",
      title: "Chop & Smile Restaurant Menu",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
      badge: "RESTAURANT MENU",
      description: "Energetic and warm fire-toned advertising flyer for 'Chop & Smile'. Flat orange listings paired with dark crimson details tracking fried rice plates, noodles, and assorted local dishes inside a smooth pill-shaped layout.",
      scope: ["Menu items typesetting layout", "High contrast citrus-red layout sheets", "Interactive custom culinary flyers"],
      colors: ["#ea580c", "#ca8a04", "#7f1d1d"]
    },
    {
      id: "deebel-delight",
      title: "Deebel's Delight Custom Print Menu",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
      badge: "LUXURY MENUMAP",
      description: "Clean elegant menu catalog on high-texture marble-styled background. Organizes diverse local delicacies (Fried rice, Okro soup, Assorted noodles) with colorful capsule tags and crisp rounded picture frames.",
      scope: ["Marble background layout mapping", "Capsule elements styling", "Delicacy photography grid alignment"],
      colors: ["#14532d", "#b45309", "#f8fafc"]
    },
    {
      id: "crave-corner",
      title: "Crave Corner Black Grid Menu",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=600&auto=format&fit=crop",
      badge: "CHALK BOARD MENU",
      description: "Striking black menu poster. Features a high contrast dark chalk slate detailing prices of Fried Rice, Noodles, Shawarma, and extras, accented with glowing orange headers and fine chalk doodles.",
      scope: ["Chalk texture background simulation", "Price grid typography sheets", "Food outline sketches layout"],
      colors: ["#000000", "#ea580c", "#ffffff"]
    },
    {
      id: "dagz-menu",
      title: "DAGZ Official Restaurant Catalog",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop",
      badge: "MINIMAL MENU POSTER",
      description: "A dark minimalist luxury culinary poster. Elegant black background capturing flying fresh ingredients, crisp cocktails, tomato sauce stews, and traditional soup bowls organized in sharp diagonal panels.",
      scope: ["Luxury dark theme catalog layouts", "Aroma ingredients vector splash", "Professional gourmet food plating"],
      colors: ["#000000", "#ca8a04", "#ffffff"]
    },
    {
      id: "gurman-cafe",
      title: "Gurman Café Fine Dinner Card",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
      badge: "FINE DINING BREATHE",
      description: "Luxury steakhouse dinner flyer. Deep slate charcoal canvas with real steak in heavy iron skillets alongside rosemary, garlic bulbs, and a bottle of wine. Handcrafted elegant menu text lists.",
      scope: ["Textured charcoal paper backdrop layout", "Russian cursive script integration", "Gourmet beef steak visual lighting"],
      colors: ["#1c1917", "#a8a29e", "#ffffff"]
    },
    {
      id: "cuginiz-pizza",
      title: "Cugini'z Tri-Fold Pizza Brochure",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
      badge: "BROCHURE LAYOUT",
      description: "Warm styled high contrast tri-fold layouts tracking wood-fired pizzas, fresh salads, custom desert pastries, and spicy dipping sauces organized on bold yellow textured card bases.",
      scope: ["Tri-fold booklet paper layout alignment", "Custom pizza flat visual icons", "Pricing grid column matrices"],
      colors: ["#ea580c", "#ca8a04", "#312e81"]
    },
    {
      id: "edunova-poster",
      title: "Edunova Corporate Motivation Poster",
      category: "Graphic Design",
      img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop",
      badge: "MOTIVATIONAL BRANDING",
      description: "Inspirational corporate poster centered on 'Self Respect'. Structured navy-gold grid summarizing self-worth, value, and personal transformation inside modern bento grid cards.",
      scope: ["Corporate branding content matrices", "Metallic gold vectors gradients", "Inspirational portrait rendering layout"],
      colors: ["#1e3a8a", "#ca8a04", "#f8fafc"]
    },
    {
      id: "primo-milk",
      title: "Primo Milk Product Promotion",
      category: "Branding",
      img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop",
      badge: "BEVERAGE GRAPHICS",
      description: "Indulgent commercial advert for 'Primo Flavour Milk' showing a creamy coffee bottle surrounded by liquid caramel bands, floating glossy beige beads, and chocolate roasted espresso grains.",
      scope: ["Caramel ribbon fluid mechanics maps", "Soft studio color lighting layout", "Promotional beverage copy typography"],
      colors: ["#451a03", "#78350f", "#fef3c7"]
    },
    {
      id: "hoodie-fashion",
      title: "One Think Hoodie Poster Design",
      category: "Branding",
      img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop",
      badge: "APPAREL PACKS",
      description: "High-end street fashion advertisement poster for 'One Think Hoodie'. Neon kelly-green thick cotton fleece pullover floating on clean abstract gradient green backdrops representing fresh streetwear design launches.",
      scope: ["Apparel vector logo mockup", "Neon green editorial palette layouts", "Clean abstract studio frame drops"],
      colors: ["#15803d", "#16a34a", "#ffffff"]
    },
    {
      id: "cyberpunk-music-video",
      title: "Neon Echoes - Cyberpunk Music Video",
      category: "Video Editing",
      img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      badge: "MUSIC VIDEO",
      description: "A futuristic cyberpunk music video featuring deep electric magenta lights, neon billboards, high-octane visual cuts, and atmospheric synthesizer elements that match a dynamic audio frequency spectrum.",
      scope: ["Neon-color grading mapping", "Audio-reactive velocity grading", "Futuristic motion overlay design"],
      colors: ["#ec4899", "#8b5cf6", "#040114"]
    },
    {
      id: "ethereal-cinematography",
      title: "Solitude - Cinematic Nature Reel",
      category: "Video Editing",
      img: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop",
      badge: "CINEMATOGRAPHY REEL",
      description: "An high-fidelity ethereal cinematographic video showcasing dramatic golden hour mountain vistas, misty evergreen canopies, slow-motion bird flights, and custom warm color grading textures.",
      scope: ["Anamorphic ratio composition", "Golden-hour color space styling", "Epic dynamic drone camera editing"],
      colors: ["#ca8a04", "#022c22", "#0c0a09"]
    }
  ];

  const blogPostsData = [
    {
      id: "sensory-design-jollof",
      title: "The Psychology of Sensory Design in Culinary Marketing",
      excerpt: "Unveiling the secrets behind the Chef Goodness flyer's composition and chromatic power.",
      content: `In modern digital food advertising, catching someone's attention relies on triggering sensory and flavor centers of the brain through sight and layout alone. This is known as **sensory design**.

### 1. The Power of Amber & Sunset Palettes
We selected our custom amber (#f59e0b) and vibrant red (#dc2626) tones intentionally. Historically, warm tones have been shown to increase cardiovascular activity and stimulate hunger cues. These colors emulate caramelized finishes, high-temperature cooking, and rustic spice blends characteristic of high-end West African Jollof rice.

### 2. High-Contrast Dark Backdrop Framing
By surrounding the vibrant dish with a rich, velvety black background, the eye has nowhere to wander but directly to the center. The deep charcoal space acts as an acoustic soundboard, emphasizing the steam, texture detail, and colorful green peas.

### 3. Visual Depth Structure
The visual layout features a three-tier depth perspective:
- **Foreground:** Hand holding the bowl, welcoming the viewer to partake.
- **Midground:** Polished black bowl filled with steaming Jollof and roasted meat.
- **Background:** Ghosted brown display typography reading "HOT & SPICY" with ascending vertical steam overlays.

By creating depth, we turn a simple flyer into an immersive, appetizing story.`,
      readTime: "4 min read",
      date: "June 18, 2026",
      category: "Creative Insights",
      img: "/src/assets/images/chef_goodness_jollof_1782082831204.jpg",
      tags: ["Culinary Marketing", "Visual Hierarchy", "Color Psychology"],
      author: {
        name: "Chef Marcus Goodness",
        role: "Ad Director & Master Chef",
        avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&h=150&fit=crop"
      }
    },
    {
      id: "motion-micro-interactions",
      title: "Synchronous Simulators: Bringing Motion to Ad Campaigns",
      excerpt: "Why static advertisements are losing and how micro-moments of responsive movement improve user engagement.",
      content: `Today's screen real estate is overcrowded. With standard banners getting overlooked in a phenomenon known as banner blindness, motion design is no longer an optional overlay—it's the core system.

### 1. Micro-moments & Transition Framing
Using spring physics calculations rather than linear easing maps brings organic weight back to visual screens. Buttons that squish under pressure, panels that slide in with inertia, and content that staggers entry make digital artifacts feel physical.

### 2. Responsive Interaction Rules
In our studio, we ensure that every interaction has an immediate, cohesive visual consequence:
- Hover states must employ soft brightness transitions instead of instantaneous flashes.
- Modals must emerge with scaling dynamics that originate from the pointer's contact zone.
- Custom sliders must simulate friction to prevent user disorientation!

### 3. Boosting Retention Values
Our user testing analytics indicate that interfaces styled with comprehensive micro-animations experience an engagement duration increase of up to 240% compared to traditional flat layouts. Beautiful, responsive feedback translates directly into brand value.`,
      readTime: "3 min read",
      date: "June 12, 2026",
      category: "UX / Motion",
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      tags: ["Motion Design", "UX Best Practices", "Spring Physics"],
      author: {
        name: "Elara Vane",
        role: "Head of Motion Creative",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
      }
    },
    {
      id: "bento-grid-corporate-design",
      title: "Beyond the Screen: The Metallic Bento Grid System",
      excerpt: "Discussing the rise of structured layouts and physical-touch elements in modern corporate material design.",
      content: `Cleanliness doesn't have to look boring. The rise of the **Bento Grid** has changed corporate and promotional styling from chaotic, nested grids to structured, highly legible modules.

### 1. The Anatomy of Bento Layouts
Originating from physical Japanese bento lunchboxes, this design methodology divides screens into clean cards of asymmetric but cohesive sizes. Every card serves as a self-contained visual island:
- Larger focus cards house primary copy or images.
- Supporting sidebar boxes list metadata, tags, or links.
- Nano-elements display simple numbers or binary status dots.

### 2. Metallic Contrast & Gold Vectors
In the Edunova Corporate series, we utilized high-fidelity gold vectors resting against luxurious navy grids (#1e3a8a). Pairing crisp serif display typography with monospace labels creates a wonderful synthesis of traditional corporate prestige and tech-forward minimalism.

### 3. Structural Integrity & Legibility
Because information is safely segmented into its own capsule cards, layouts remain fully responsive. Bento compartments effortlessly shuffle into a single file column on mobile screens without sacrificing typographic hierarchies.`,
      readTime: "5 min read",
      date: "June 05, 2026",
      category: "Design Systems",
      img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
      tags: ["Bento Grid", "Material Design", "Corporate Identity"],
      author: {
        name: "Sylas Sterling",
        role: "Principal Brand Architect",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
      }
    }
  ];

  // Deep-linking support to open project via query parameter or URL hash automatically
  useEffect(() => {
    const checkDeepLink = () => {
      const params = new URLSearchParams(window.location.search);
      const projectId = params.get('project');
      const blogId = params.get('blog');

      if (projectId) {
        const found = projectsData.find(p => p.id === projectId);
        if (found) {
          setSelectedProject(found);
          setTimeout(() => {
            const el = document.getElementById('portfolio');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 600);
        }
      } else if (blogId) {
        const found = blogPostsData.find(b => b.id === blogId);
        if (found) {
          setSelectedBlogPost(found);
          setTimeout(() => {
            const el = document.getElementById('blog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 600);
        }
      } else {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#project-')) {
          const idFromHash = hash.replace('#project-', '');
          const found = projectsData.find(p => p.id === idFromHash);
          if (found) {
            setSelectedProject(found);
            setTimeout(() => {
              const el = document.getElementById('portfolio');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 600);
          }
        } else if (hash && hash.startsWith('#blog-')) {
          const idFromHash = hash.replace('#blog-', '');
          const found = blogPostsData.find(b => b.id === idFromHash);
          if (found) {
            setSelectedBlogPost(found);
            setTimeout(() => {
              const el = document.getElementById('blog');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 600);
          }
        }
      }
    };
    
    // Check on initial mount
    const timer = setTimeout(checkDeepLink, 200);
    
    // Listen to hashchange events
    window.addEventListener('hashchange', checkDeepLink);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', checkDeepLink);
    };
  }, []);

  const filteredProjects = projectFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category.toLowerCase().includes(projectFilter.toLowerCase()) || p.title.toLowerCase().includes(projectFilter.toLowerCase()));

  return (
    <div className="relative min-h-screen bg-[#030013] text-zinc-100 font-sans overflow-x-hidden bg-grid-pattern">
      
      {/* Absolute Loading Overlay Layer */}
      <AnimatePresence mode="wait">
        {siteLoading && (
          <motion.div
            key="site-loader"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              y: -100,
              scale: 0.98,
              transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
            }}
            className="fixed inset-0 z-[9999] bg-[#030013] flex flex-col items-center justify-center p-6 text-center select-none"
          >
            {/* Ambient Background Grid Pattern with Glow */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            <div className="absolute w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
            <div className="absolute w-[400px] h-[400px] rounded-full bg-fuchsia-600/10 blur-[100px] pointer-events-none translate-x-12 translate-y-12" />

            {/* Premium Branding Core Monogram */}
            <div className="relative mb-8">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-48 h-48 flex items-center justify-center filter drop-shadow-[0_0_35px_rgba(139,92,246,0.35)]"
              >
                <McsLogo className="w-full h-full text-white" fillColor="#ffffff" starColor="#a78bfa" />
              </motion.div>
            </div>

            {/* Display Typography Title */}
            <div className="space-y-4 max-w-lg relative z-10">
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                MAGIC CREATIVE STUDIO
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xs uppercase font-semibold text-zinc-500 tracking-[0.3em] font-mono"
              >
                Interactive Brand Workspace
              </motion.p>
            </div>

            {/* Premium Loading Progress Panel */}
            <div className="mt-16 w-full max-w-sm relative z-10">
              {/* Counter Display */}
              <div className="flex flex-col sm:flex-row justify-between items-center sm:items-baseline gap-2 mb-3">
                <span className="text-xs font-mono text-zinc-400 font-medium transition-all duration-300">
                  {getLoaderSub(loadPercent)}
                </span>
                <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 font-mono">
                  {loadPercent}%
                </span>
              </div>

              {/* Progress Bar Track */}
              <div className="w-full h-[6px] rounded-full bg-slate-950 border border-purple-950/40 relative overflow-hidden p-[1px]">
                {/* Filled Gradient segment */}
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 shadow-[0_0_12px_rgba(139,92,246,0.3)] transition-all duration-100"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>

              {/* Secure host and frame indicators */}
              <div className="flex justify-center items-center gap-2 mt-6 text-[10px] text-zinc-500 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>WORKSPACE INITIALIZATION COMPLETED</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Scroll Depth Indicator Progress Bar */}
      <div 
        id="scroll-depth-bar" 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 z-[100] transition-all duration-75 origin-left"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Dynamic Glowing Background Orbs */}
      <div id="orb-1" className="absolute top-[5%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-900/20 blur-[130px] animate-pulse-glow pointer-events-none"></div>
      <div id="orb-2" className="absolute top-[35%] right-[-10%] w-[600px] h-[600px] rounded-full bg-fuchsia-900/15 blur-[150px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '3s' }}></div>
      <div id="orb-3" className="absolute bottom-[10%] left-[15%] w-[550px] h-[550px] rounded-full bg-purple-900/20 blur-[130px] pointer-events-none"></div>

      {/* TOP DECORATIVE MARGINS BAR - Professional architectural clean design (No tech-slop) */}
      <div className="w-full border-b border-purple-950/40 bg-[#040118]/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#home" id="logo-brand" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-105 duration-350">
              <McsLogo className="w-full h-full text-white" fillColor="#ffffff" starColor="#c084fc" />
              {/* Intelligent outer halo aura */}
              <div className="absolute inset-0 bg-violet-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-white leading-none">MAGIC</span>
              <span className="text-[10px] uppercase font-bold text-violet-400 tracking-[0.25em]">Creative Studio</span>
            </div>
          </a>

          {/* Central Nav Links */}
          <nav id="navbar-links" className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a 
              href="#home" 
              onClick={() => setActiveTab('home')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'home' ? 'text-white font-semibold' : ''}`}
            >
              Home
              {activeTab === 'home' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
            <a 
              href="#services" 
              onClick={() => setActiveTab('services')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'services' ? 'text-white font-semibold' : ''}`}
            >
              Services
              {activeTab === 'services' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
            <a 
              href="#portfolio" 
              onClick={() => setActiveTab('portfolio')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'portfolio' ? 'text-white font-semibold' : ''}`}
            >
              Portfolio
              {activeTab === 'portfolio' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
            <a 
              href="#about" 
              onClick={() => setActiveTab('about')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'about' ? 'text-white font-semibold' : ''}`}
            >
              About
              {activeTab === 'about' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
            <a 
              href="#blog" 
              onClick={() => setActiveTab('blog')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'blog' ? 'text-white font-semibold' : ''}`}
            >
              Blog
              {activeTab === 'blog' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
            <a 
              href="#premium-server" 
              onClick={() => setActiveTab('premium-server')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'premium-server' ? 'text-white font-semibold' : ''}`}
            >
              Premium Node
              {activeTab === 'premium-server' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
            <a 
              href="#contact" 
              onClick={() => setActiveTab('contact')}
              className={`transition-colors relative py-2 hover:text-white ${activeTab === 'contact' ? 'text-white font-semibold' : ''}`}
            >
              Contact
              {activeTab === 'contact' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></span>
              )}
            </a>
          </nav>

          {/* CTA Header Button */}
          <div id="header-cta" className="flex items-center gap-3">
            <a 
              href="#ai-generator" 
              className="hidden sm:flex relative overflow-hidden group px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-xs font-bold text-white shadow-lg shadow-violet-700/20 hover:shadow-violet-700/40 hover:-translate-y-0.5 transition-all items-center gap-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              {/* Shimmer flare style */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000"></div>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-xl bg-violet-950/20 border border-violet-500/20 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-violet-900/10 cursor-pointer transition-all focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 animate-pulse" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile drawer drop-down menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Tap backdrop shadow to close */}
              <motion.div
                key="mobile-menu-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-20 bg-black/60 backdrop-blur-xs z-30 md:hidden pointer-events-auto"
              />

              {/* Absolutely positioned floating panel */}
              <motion.div
                key="mobile-menu-panel"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden absolute top-20 left-0 right-0 w-full bg-[#040118]/95 backdrop-blur-lg border-b border-purple-950/40 overflow-y-auto max-h-[calc(100vh-5rem)] z-40"
              >
                <div className="px-4 py-5 space-y-3.5 flex flex-col">
                  <a 
                    href="#home" 
                    onClick={() => {
                      setActiveTab('home');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'home' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Home
                  </a>
                  <a 
                    href="#services" 
                    onClick={() => {
                      setActiveTab('services');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'services' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Services
                  </a>
                  <a 
                    href="#portfolio" 
                    onClick={() => {
                      setActiveTab('portfolio');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'portfolio' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Portfolio
                  </a>
                  <a 
                    href="#about" 
                    onClick={() => {
                      setActiveTab('about');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'about' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    About
                  </a>
                  <a 
                    href="#blog" 
                    onClick={() => {
                      setActiveTab('blog');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'blog' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Blog
                  </a>
                  <a 
                    href="#premium-server" 
                    onClick={() => {
                      setActiveTab('premium-server');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'premium-server' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Premium Node
                  </a>
                  <a 
                    href="#contact" 
                    onClick={() => {
                      setActiveTab('contact');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-semibold px-4 py-2.5 rounded-xl transition-all ${
                      activeTab === 'contact' 
                        ? 'text-white bg-violet-600/15 border-l-2 border-violet-500' 
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Contact
                  </a>
                  <div className="pt-3.5 border-t border-purple-950/20 px-4">
                    <a 
                      href="#ai-generator"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full relative overflow-hidden group py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-xs font-bold text-white shadow-lg shadow-violet-700/20 flex items-center justify-center gap-2"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>

      {/* Structural layout spacer to prevent Hero section layout overlap with fixed top bar header */}
      <div className="h-20 w-full" />

      {/* HERO SECTION */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative">
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          
          {/* Badge pill */}
          <div id="hero-badge" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-950/20 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#ec4899] animate-ping"></span>
            <span className="text-[11px] font-bold tracking-widest uppercase text-violet-300 font-mono">WHERE IDEAS BECOME VISUAL IMPACT</span>
          </div>

          {/* Headline heading */}
          <h1 id="hero-title" className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-[1.05]">
            We Create Designs <br />
            That Make Brands <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500 text-neon-glow font-black inline-block relative">
              Impossible to Ignore
              <span className="absolute bottom-1 left-0 w-full h-[4px] bg-fuchsia-500/20 blur-[1px]"></span>
            </span>
          </h1>

          <p id="hero-description" className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Professional Graphic Design and Video Editing services that help businesses stand out, connect and leave a lasting impression. From futuristic motion graphics to elegant physical visual guidelines, our creations transcend physical boundaries.
          </p>

          {/* Core CTAs */}
          <div id="hero-actions" className="flex flex-wrap items-center gap-4 pt-3">
            <a 
              href="#portfolio"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-sm font-bold text-white shadow-lg shadow-violet-700/30 hover:shadow-violet-500/50 hover:scale-[1.02] transition-all flex items-center gap-2 group"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 rounded-full border border-violet-500/25 bg-violet-950/10 hover:bg-violet-950/30 text-sm font-bold text-zinc-300 hover:text-white hover:border-violet-400/50 transition-all flex items-center gap-2 group"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Social Proof indicators */}
          <div id="hero-social-proof" className="w-full grid grid-cols-2 gap-6 pt-10 border-t border-purple-950/40 mt-6 max-w-lg">
            
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&crop=face" 
                  alt="Client portrait" 
                  className="w-10 h-10 rounded-full border border-[#030013] object-cover" 
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" 
                  alt="Client portrait" 
                  className="w-10 h-10 rounded-full border border-[#030013] object-cover" 
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=50&h=50&fit=crop&crop=face" 
                  alt="Client portrait" 
                  className="w-10 h-10 rounded-full border border-[#030013] object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-xl font-black text-white leading-none">150+</div>
                <div className="text-xs text-zinc-400 font-medium">Happy Clients</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-violet-950/40 border border-violet-500/20 flex items-center justify-center text-violet-400 font-bold">
                <Award className="w-5 h-5 text-fuchsia-400" />
              </div>
              <div>
                <div className="text-xl font-black text-white leading-none">98%</div>
                <div className="text-xs text-zinc-400 font-medium">Project Success</div>
              </div>
            </div>

          </div>

        </div>

        {/* HERO VISUAL MOCKUP FRAMES (RIGHT SIDE) */}
        <div id="hero-visuals-col" className="lg:col-span-5 relative w-full flex items-center justify-center min-h-[460px] select-none">
          <div className="absolute w-[360px] h-[360px] rounded-full bg-violet-600/10 blur-[90px] animate-pulse-glow pointer-events-none"></div>

          {/* Frame 1: Brand Identity Card (Upper right) */}
          <div 
            id="mock-brand-card" 
            className="absolute top-4 right-0 md:right-4 w-[210px] glass-panel rounded-2xl p-4 border border-violet-500/20 shadow-2xl z-20 animate-float-slow"
          >
            <div className="w-7 h-7 rounded-lg bg-violet-900/40 flex items-center justify-center border border-violet-500/30 mb-3">
              <span className="text-[10px] font-black text-violet-300">M</span>
            </div>
            <div className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-widest mb-1">Brand Identity</div>
            <div className="font-mono text-[9px] text-zinc-400 uppercase tracking-[0.18em] leading-tight mb-3">SYSTEMATIC INTEGRATION</div>
            <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-2">
              <div className="w-full sm:flex-1 h-1.5 bg-violet-950/50 rounded overflow-hidden">
                <div className="w-4/5 h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
              </div>
              <div className="w-full sm:flex-1 h-1.5 bg-violet-950/50 rounded overflow-hidden">
                <div className="w-3/5 h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
              </div>
            </div>
          </div>

          {/* Frame 2: Social Media Design Card (Upper left) */}
          <div 
            id="mock-social-card" 
            className="absolute top-[150px] left-0 md:left-4 w-[240px] glass-panel rounded-2xl overflow-hidden border border-violet-500/20 shadow-2xl z-10 animate-float-reverse"
          >
            <div className="h-28 bg-[#09051d] relative flex items-center justify-center group">
              <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#09051d] via-transparent to-transparent"></div>
              {/* Floating emblem */}
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-violet-800 text-[8px] font-mono tracking-wider font-semibold text-white">Ps</div>
            </div>
            <div className="p-3 bg-slate-950/40">
              <div className="text-[10px] text-fuchsia-400 tracking-widest font-bold uppercase mb-0.5">SOCIAL MEDIA DESIGN</div>
              <div className="text-xs font-semibold text-white leading-tight">Elevating Digital Presence</div>
            </div>
          </div>

          {/* Frame 3: Video Editing Timeline Dashboard (Bottom center, wide responsive) */}
          <div 
            id="mock-video-timeline" 
            className="absolute bottom-[-10px] w-full md:w-[480px] bg-[#0c0828]/90 border border-violet-500/30 rounded-2xl shadow-2xl overflow-hidden z-30 transition-shadow hover:border-fuchsia-500/30 duration-300"
          >
            {/* Window bar */}
            <div className="px-4 py-2 bg-[#090520] border-b border-violet-950/50 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block"></span>
              </div>
              <div className="text-[9px] font-mono tracking-widest text-violet-400 font-medium">VIDEO TIMELINE SIMULATOR</div>
              <div className="px-1.5 py-0.5 rounded bg-violet-900/60 text-[8px] font-mono font-bold text-violet-200">Pr</div>
            </div>

            {/* Video preview / active frame simulation */}
            <div className="p-4 flex flex-col gap-3">
              <div className="h-24 rounded-lg bg-[#040114] relative border border-violet-950 flex items-center justify-center overflow-hidden">
                <img 
                  src="/src/assets/images/magic_hero_visual_1781943084599.jpg" 
                  alt="Dynamic mock design illustration" 
                  className={`w-full h-full object-cover transition-transform duration-1000 ${isTimelinePlaying ? 'scale-105 saturate-125' : 'scale-100 opacity-80'}`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Active playback controls overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-between p-2">
                  <button 
                    onClick={() => setIsTimelinePlaying(!isTimelinePlaying)} 
                    className="w-10 h-10 rounded-full bg-violet-500/80 hover:bg-violet-500 flex items-center justify-center text-white cursor-pointer hover:scale-105 transition-all outline-none"
                    title={isTimelinePlaying ? 'Pause Simulation' : 'Play Timeline'}
                  >
                    {isTimelinePlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
                  </button>
                  <div className="text-[10px] font-mono text-zinc-300 bg-black/50 px-2 py-0.5 rounded select-none">
                    00:14:{timelineProgress < 10 ? `0${timelineProgress}` : timelineProgress}
                  </div>
                </div>
              </div>

              {/* Tracks editing blocks timeline */}
              <div className="space-y-1.5 pt-1 border-t border-violet-950/30">
                {/* Track Video-1 */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] font-mono font-extrabold text-violet-400 w-3">V1</span>
                  <div className="flex-1 h-5 rounded bg-violet-950/40 relative border border-violet-900/30 flex items-center px-1 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded opacity-80" 
                      style={{ width: '45%' }}
                    ></div>
                    <div 
                      className="ml-1 h-full bg-gradient-to-r from-fuchsia-600 to-rose-600 rounded opacity-80" 
                      style={{ width: '35%' }}
                    ></div>
                    <span className="absolute left-2 text-[8px] font-mono text-white pointer-events-none text-xs font-semibold">Intro_Sequence.mp4</span>
                  </div>
                </div>

                {/* Track Audio-1 */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] font-mono font-extrabold text-violet-400 w-3">A1</span>
                  <div className="flex-1 h-5 rounded bg-teal-950/20 relative border border-teal-900/30 flex items-center px-1 overflow-hidden">
                    <div 
                      className="h-full bg-[#10b981]/25 border-r border-[#10b981] rounded flex items-center overflow-hidden" 
                      style={{ width: '85%' }}
                    >
                      {/* Audio wave vectors styling */}
                      <span className="text-[7px] font-mono text-[#10b981] pl-2 font-bold tracking-widest whitespace-nowrap">▆▇▆▅▃▆▇▆▅▃▆▇  Ambient_Master.wav</span>
                    </div>
                  </div>
                </div>

                {/* Timeline Cursor Seeker Scrubber */}
                <div className="relative pt-2">
                  {/* Cursor */}
                  <div 
                    className="absolute top-0 w-0.5 h-16 bg-fuchsia-500 z-40 transition-all duration-75"
                    style={{ left: `${timelineProgress}%` }}
                  >
                    <div className="absolute top-[-4px] left-[-4px] w-2.5 h-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#ec4899]"></div>
                  </div>
                  {/* Ruler */}
                  <div className="w-full h-2 rounded bg-violet-950/60 relative overflow-hidden flex justify-between px-1">
                    {[...Array(10)].map((_, i) => (
                      <span key={i} className="w-0.5 h-full bg-violet-800/50"></span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* AI DESIGN BRIEF & CAMPAIGN ACCELERATOR TOOL */}
      <section id="ai-generator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        <div className="absolute w-[400px] h-[400px] rounded-full bg-indigo-900/10 blur-[130px] bottom-0 left-[10%] pointer-events-none"></div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">MAGIC DISRUPTION ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
            AI Creative Brief Accelerator
          </h2>
          <p className="text-zinc-400 mt-2 text-sm leading-relaxed max-w-2xl mx-auto">
            Input your parameters, target demographic, and project scope. Our custom Gemini model will instantly build a custom artistic concept mockup, ideal palette colors, and timeline scheduling phases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Brief Input Form */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-violet-500/20 shadow-2xl relative overflow-hidden bg-[#0d0728]/80">
            <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-b from-violet-500 via-fuchsia-500 to-pink-500"></div>

            <h3 className="text-lg font-bold text-white uppercase ml-2 mb-4 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-violet-400" /> Initialize Brief
            </h3>

            <form onSubmit={handleGenerateBrief} className="space-y-4 ml-2">
              <div>
                <label className="block text-xs uppercase font-semibold text-violet-300 font-mono tracking-wider mb-1">Service Required</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBriefService('Graphic Design')}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${briefService === 'Graphic Design' ? 'bg-violet-600/30 border-violet-400 text-white shadow-lg' : 'bg-[#040212]/50 border-violet-950 text-zinc-400 hover:text-white hover:border-violet-800'}`}
                  >
                    Graphic Design
                  </button>
                  <button
                    type="button"
                    onClick={() => setBriefService('Video Editing')}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${briefService === 'Video Editing' ? 'bg-violet-650/30 border-violet-400 text-white shadow-lg' : 'bg-[#040212]/50 border-violet-950 text-zinc-400 hover:text-white hover:border-violet-800'}`}
                  >
                    Video Editing
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold text-violet-300 font-mono tracking-wider mb-1">Company / Brand Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Acme Cosmetics, Apex Gaming"
                  value={briefBrand}
                  onChange={(e) => setBriefBrand(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#040212]/60 focus:bg-[#080424] focus:border-violet-400 text-sm text-white placeholder-zinc-600 outline-none transition-all font-sans"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold text-violet-300 font-mono tracking-wider mb-1">Target Audience</label>
                <input 
                  type="text"
                  placeholder="e.g. Gen Z skaters, luxury skincare buyers"
                  value={briefAudience}
                  onChange={(e) => setBriefAudience(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#040212]/60 focus:bg-[#080424] focus:border-violet-400 text-sm text-white placeholder-zinc-600 outline-none transition-all font-sans"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold text-violet-300 font-mono tracking-wider mb-1">Design Vision & Specifications</label>
                <textarea 
                  rows={4}
                  placeholder="Describe your design goals, required mood vibes (minimalist, synthwave, extreme neon, bold print)..."
                  value={briefDesc}
                  onChange={(e) => setBriefDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#040212]/60 focus:bg-[#080424] focus:border-violet-400 text-sm text-white placeholder-zinc-600 outline-none transition-all resize-none font-sans"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={isGeneratingBrief || !briefDesc.trim()}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg shadow-violet-750/30 hover:shadow-violet-700/50 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGeneratingBrief ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Request...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Creative Proposal</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Prompt Loading / Response Display document sheet */}
          <div className="lg:col-span-7 h-full">
            {isGeneratingBrief && (
              <div className="h-full min-h-[400px] rounded-2xl border border-violet-500/20 bg-[#0d0728]/50 flex flex-col items-center justify-center p-8 text-center gap-4 relative overflow-hidden backdrop-blur-sm shadow-xl">
                <Loader2 className="w-12 h-12 text-violet-400 animate-spin" />
                <div className="text-base font-bold text-white tracking-wide uppercase">Brief Synthesis In Progress</div>
                <p className="text-xs font-mono text-fuchsia-400 max-w-sm animate-pulse">
                  {loadingTexts[briefLoadingStep]}
                </p>
                {/* Floating ambient math vectors mockups */}
                <div className="absolute top-4 left-4 text-[9px] font-mono text-violet-950 uppercase">MATRIX CODE: SYNC_V4</div>
                <div className="absolute bottom-4 right-4 text-[9px] font-mono text-violet-950 uppercase">GEMINI-3.5-FLASH-ENGINE</div>
              </div>
            )}

            {!isGeneratingBrief && !briefResult && (
              <div className="h-full min-h-[400px] rounded-2xl border border-violet-950/50 bg-[#040214]/60 flex flex-col items-center justify-center p-8 text-center gap-4 border-dashed relative">
                <div className="w-16 h-16 rounded-full bg-violet-950/40 border border-violet-500/10 flex items-center justify-center text-violet-400">
                  <Palette className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-zinc-300 uppercase font-mono">Awaiting Campaign Specification</h4>
                <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
                  Use the campaign specification form to configure your creative guidelines. Our AI architecture will generate custom timeline projections on this digital mockup sheet.
                </p>
              </div>
            )}

            {!isGeneratingBrief && briefResult && (
              <motion.div 
                variants={briefContainerVariants}
                initial="hidden"
                animate="show"
                className="glass-panel rounded-2xl border border-violet-400/30 shadow-2xl overflow-hidden relative bg-[#0c0823]/95"
              >
                
                {/* Proposal sheet header */}
                <motion.div 
                  variants={briefItemVariants}
                  className="px-6 py-4 bg-gradient-to-r from-violet-950/60 to-purple-950/60 border-b border-violet-900/40 flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-fuchsia-400">MAGIC DISRUPTION BLUEPRINT</span>
                    <h4 className="text-xl font-black uppercase text-white tracking-tight">{briefResult.conceptTitle}</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-[9px] font-mono font-black text-violet-300 uppercase">
                    {briefResult.aestheticStyle}
                  </span>
                </motion.div>
 
                <div className="p-6 space-y-6">
                  {/* Creative Concept */}
                  <motion.div variants={briefItemVariants}>
                    <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] font-black border-l-2 border-[#8B5CF6] pl-2.5 mb-2">ART STATEMENTS & CONCEPT</h5>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">{briefResult.creativeConcept}</p>
                  </motion.div>
 
                  {/* Aesthetic Color Palettes with real color buttons */}
                  <motion.div variants={briefItemVariants}>
                    <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] font-black border-l-2 border-[#8B5CF6] pl-2.5 mb-3">BALANCED COLOR SCHEME</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {briefResult.suggestedColors?.map((color: any, idx: number) => (
                        <div key={idx} className="p-3 rounded-lg bg-zinc-950/50 border border-violet-950 flex items-center gap-3">
                          <div className="w-10 h-10 rounded shadow-md flex-shrink-0 border border-white/10" style={{ backgroundColor: color.hex }}></div>
                          <div className="overflow-hidden">
                            <div className="text-xs font-bold text-white truncate">{color.name}</div>
                            <div className="text-[10px] font-mono text-zinc-500 truncate">{color.hex}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
 
                  {/* Split scope and timelines */}
                  <motion.div variants={briefItemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Deliverables lists */}
                    <div>
                      <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] font-black border-l-2 border-[#8B5CF6] pl-2.5 mb-3">SCOPE OF DELIVERABLES</h5>
                      <ul className="space-y-2">
                        {briefResult.scopeOfWork?.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <Check className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0 mt-0.5" />
                            <span className="text-xs text-zinc-300 leading-tight">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
 
                    {/* Timeline schedule */}
                    <div>
                      <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] font-black border-l-2 border-[#8B5CF6] pl-2.5 mb-3">PRODUCTION PHASES</h5>
                      <div className="space-y-3">
                        {briefResult.implementationTimeline?.map((item: any, idx: number) => (
                          <div key={idx} className="relative pl-4 border-l border-violet-900/50 pb-1.5 last:pb-0">
                            {/* Dot timeline */}
                            <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-violet-500"></div>
                            <div className="text-xs font-semibold text-white leading-none">{item.phase}</div>
                            <div className="text-[10px] font-mono text-zinc-500 mt-1">{item.duration}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
 
                  {/* Summary / Director note quote block */}
                  {briefResult.magicDirectorQuote && (
                    <motion.div 
                      variants={briefItemVariants}
                      className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/15 flex items-start gap-3 relative mt-6"
                    >
                      <span className="text-2xl text-fuchsia-400 font-serif leading-none absolute top-2 left-2 pointer-events-none opacity-40">“</span>
                      <div className="text-xs text-zinc-400 italic font-sans pl-2 leading-relaxed">
                        {briefResult.magicDirectorQuote}
                      </div>
                    </motion.div>
                  )}
 
                  <motion.div 
                    variants={briefItemVariants}
                    className="mt-4 pt-4 border-t border-violet-900/30 flex flex-wrap items-center justify-between gap-4"
                  >
                    <span className="text-xs font-mono text-zinc-500 font-semibold uppercase">{briefResult.estimatedTimeline || 'Estimated: 5 Days'}</span>
                    <a 
                      href="#contact"
                      className="px-5 py-2.5 rounded-lg bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-500/30 text-xs font-bold text-white tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Rocket className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Lock In Team</span>
                    </a>
                  </motion.div>
 
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        <div className="absolute w-[450px] h-[450px] rounded-full bg-purple-900/10 blur-[120px] top-[15%] right-[-10%] pointer-events-none"></div>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">WHAT WE DO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
            Our Creative Services
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Service Column 1: Graphic Design */}
          <div className="glass-panel rounded-3xl p-8 border border-violet-550/20 bg-[#0b0725]/80 hover:scale-[1.01] hover:border-violet-500/30 transition-all shadow-2xl relative group">
            
            {/* Circle Icon Badge */}
            <div className="w-14 h-14 rounded-full bg-violet-900/30 border border-violet-500/30 flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/5">
              <Palette className="w-6 h-6 text-fuchsia-400" />
            </div>

            <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-3">
              Graphic Design
            </h3>
            
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Eye-catching designs that communicate your brand's message with impact. From corporate guidelines to extreme high-contrast cyberpunk campaigns, we develop unmatched visual standards.
            </p>

            <div className="grid grid-cols-2 gap-3 pb-4">
              {[
                "Logo Design", "Social Media Graphics", 
                "Brand Identity", "Business Cards", 
                "Flyers & Posters", "Marketing Materials"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-1 rounded bg-fuchsia-500 h-2.5"></span>
                  <span className="text-xs text-zinc-300 font-medium select-none">{item}</span>
                </div>
              ))}
            </div>

            {/* Service arrow CTA */}
            <div className="mt-6 pt-6 border-t border-violet-950/40 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest uppercase text-violet-400 font-extrabold">DISRUPT VISUAL BRANDING</span>
              <div href="#ai-generator" className="w-10 h-10 rounded-full bg-violet-950 border border-violet-500/20 group-hover:bg-gradient-to-tr group-hover:from-violet-600 group-hover:to-fuchsia-600 group-hover:border-transparent flex items-center justify-center text-zinc-400 group-hover:text-white transition-all cursor-pointer">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

          </div>

          {/* Service Column 2: Video Editing */}
          <div className="glass-panel rounded-3xl p-8 border border-violet-550/20 bg-[#0b0725]/80 hover:scale-[1.01] hover:border-violet-500/30 transition-all shadow-2xl relative group">
            
            {/* Circle Icon Badge */}
            <div className="w-14 h-14 rounded-full bg-violet-900/30 border border-violet-500/30 flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/5">
              <Video className="w-6 h-6 text-violet-400" />
            </div>

            <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-3">
              Video Editing
            </h3>
            
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Engaging videos that tell your story and captivate your audience. We orchestrate clean multi-camera cuts, high-frequency sound tuning, and visual sound staging which maximize attention spans.
            </p>

            <div className="grid grid-cols-2 gap-3 pb-4">
              {[
                "Reels & Shorts", "Motion Graphics", 
                "YouTube Editing", "Music Videos", 
                "Cinematography", "Commercial Ads",
                "Promotional Videos", "Event Highlights"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-1 rounded bg-violet-500 h-2.5"></span>
                  <span className="text-xs text-zinc-300 font-medium select-none">{item}</span>
                </div>
              ))}
            </div>

            {/* Service arrow CTA */}
            <div className="mt-6 pt-6 border-t border-violet-950/40 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest uppercase text-violet-400 font-extrabold">ACCELERATE EMOTION SPANS</span>
              <div href="#ai-generator" className="w-10 h-10 rounded-full bg-violet-950 border border-violet-500/20 group-hover:bg-gradient-to-tr group-hover:from-violet-600 group-hover:to-fuchsia-600 group-hover:border-transparent flex items-center justify-center text-zinc-400 group-hover:text-white transition-all cursor-pointer">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FEATURED PROJECTS WORK SECTION */}
      <section id="portfolio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">OUR WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
              Featured Projects
            </h2>
          </div>

          {/* Dynamic interactive filter buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'All Projects', value: 'all' },
              { label: 'Branding', value: 'branding' },
              { label: 'Graphic Design', value: 'graphic' },
              { label: 'Video Editing', value: 'video' }
            ].map((btn, idx) => (
              <button
                key={idx}
                onClick={() => setProjectFilter(btn.value)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${projectFilter === btn.value ? 'bg-violet-600 text-white shadow-lg' : 'bg-violet-950/20 border border-violet-950 hover:text-white hover:border-violet-800'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Cards Grid (Exactly 22 premium projects spanning Graphic Design and Branding) */}
        <motion.div 
          key={projectFilter}
          id="projects-grid" 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.slice(0, visibleProjectsCount).map((project, idx) => (
            <ProjectCard 
              key={project.id || idx.toString()}
              project={project}
              onClick={() => handleOpenProject(project)}
              variants={cardVariants}
            />
          ))}
        </motion.div>

        {filteredProjects.length > visibleProjectsCount && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleProjectsCount(prev => prev + 6)}
              className="px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 hover:opacity-95 shadow-xl shadow-violet-500/10 cursor-pointer flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95 group"
            >
              <ChevronDown className="w-4 h-4 text-white group-hover:translate-y-0.5 transition-transform" />
              <span>Load More Projects</span>
              <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded-full font-mono text-zinc-300 font-medium">
                {filteredProjects.length - visibleProjectsCount} remaining
              </span>
            </button>
          </div>
        )}

      </section>

      {/* WHY CHOOSE US SECTION Badge layout */}
      <section id="why-choose-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        <div className="absolute w-[400px] h-[400px] rounded-full bg-violet-900/10 blur-[130px] bottom-0 left-[20%] pointer-events-none"></div>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400 font-extrabold">WHY CHOOSE US</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
            Why Clients Choose Magic Creative Studio
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 6 badges aligned in row flex/grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {[
            {
              title: "Creative Excellence",
              text: "Innovative ideas that make an impact. We challenge typical boring tropes to secure visual supremacy.",
              icon: <Star className="w-5 h-5 text-fuchsia-400" />
            },
            {
              title: "Fast Delivery",
              text: "On-time delivery without compromising quality. Agile timelines synchronise production smoothly.",
              icon: <Zap className="w-5 h-5 text-violet-400 animate-pulse" />
            },
            {
              title: "Affordable Pricing",
              text: "High-quality graphic and motion services at fair competitive prices. High ROI on visuals.",
              icon: <DollarSign className="w-5 h-5 text-fuchsia-400" />
            },
            {
              title: "Modern Design Trends",
              text: "We track and influence the latest design paradigms to keep your brand miles ahead.",
              icon: <TrendingUp className="w-5 h-5 text-violet-400" />
            },
            {
              title: "Professional Communication",
              text: "Clear, responsive and reliable coordination. Standard weekly video alignment milestones.",
              icon: <Award className="w-5 h-5 text-fuchsia-400" />
            },
            {
              title: "Unlimited Creativity",
              text: "We bring complex ideas to life without bounds, using industry-grade modern pipelines.",
              icon: <Sparkles className="w-5 h-5 text-violet-400" />
            }
          ].map((feat, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-6 border border-violet-500/10 bg-[#0d0728]/60 hover:scale-[1.02] transition-transform">
              <div className="w-10 h-10 rounded-xl bg-violet-950/70 border border-violet-500/25 flex items-center justify-center mb-4 shadow-md">
                {feat.icon}
              </div>
              <h4 className="text-base font-bold text-white uppercase tracking-tight mb-2">{feat.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">{feat.text}</p>
            </div>
          ))}

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-fuchsia-900/10 blur-[140px] top-[10%] left-[-15%] pointer-events-none"></div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">TESTIMONIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
            What Clients Say
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Dynamic testimonial sliding layout */}
        <div className="relative max-w-4xl mx-auto flex items-center gap-4">
          
          {/* Left Arrow */}
          <button 
            onClick={() => setActiveTestimonial(activeTestimonial === 0 ? testimonials.length - 1 : activeTestimonial - 1)}
            className="w-11 h-11 rounded-full border border-violet-500/30 bg-violet-950/30 hover:bg-violet-900/40 flex items-center justify-center text-violet-400 hover:text-white cursor-pointer hover:border-violet-400 transition-all outline-none"
            title="Precedent Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Testimonial Active Display Card block */}
          <div className="flex-1 glass-panel rounded-3xl p-8 border border-violet-500/20 bg-[#09051f]/85 relative overflow-hidden shadow-2xl transition-all duration-300">
            <div className="flex items-center gap-1.5 text-amber-400 mb-4">
              {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>

            <blockquote className="text-sm sm:text-base text-zinc-300 italic leading-relaxed mb-6 font-sans">
              "{testimonials[activeTestimonial].quote}"
            </blockquote>

            <div className="flex items-center gap-4 border-t border-[#130b35] pt-5">
              <img 
                src={testimonials[activeTestimonial].avatarPath} 
                alt={testimonials[activeTestimonial].name} 
                className="w-12 h-12 rounded-full object-cover border border-violet-500/30" 
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-sm font-bold text-white uppercase">{testimonials[activeTestimonial].name}</div>
                <div className="text-xs text-violet-400 font-semibold">{testimonials[activeTestimonial].role}</div>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button 
            onClick={() => setActiveTestimonial(activeTestimonial === testimonials.length - 1 ? 0 : activeTestimonial + 1)}
            className="w-11 h-11 rounded-full border border-violet-500/30 bg-violet-950/30 hover:bg-violet-900/40 flex items-center justify-center text-violet-400 hover:text-white cursor-pointer hover:border-violet-400 transition-all outline-none"
            title="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>
      </section>

      {/* CREATIVE INSIGHTS & BLOG SECTION */}
      <section id="blog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        <div className="absolute w-[400px] h-[400px] rounded-full bg-fuchsia-950/20 blur-[130px] top-[20%] right-[5%] pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">STUDIO RADAR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
              Design Insights
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 mt-4 rounded-full"></div>
            <p className="text-zinc-400 text-xs sm:text-sm mt-3 max-w-xl">
              Exploring cutting-edge visual layouts, cognitive color spaces, and advanced frontend physics systems.
            </p>
          </div>

          {/* Search bar inside header */}
          <div className="relative w-full md:w-80">
            <input 
              type="text"
              placeholder="Search tags, topics, keywords..."
              value={blogSearchQuery}
              onChange={(e) => setBlogSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-violet-950/15 border border-violet-900/40 focus:border-violet-500/60 text-xs text-white placeholder-zinc-500 focus:outline-none transition-all pl-10 shadow-[inner_0_2px_4px_rgba(0,0,0,0.4)]"
            />
            <Search className="w-4 h-4 text-violet-400/60 absolute left-3.5 top-3" />
            {blogSearchQuery && (
              <button 
                onClick={() => setBlogSearchQuery('')}
                className="absolute right-3 top-2.5 text-zinc-400 hover:text-white text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs / Chips */}
        <div className="flex flex-wrap gap-2 mb-8 items-center select-none">
          {['All', 'Creative Insights', 'UX / Motion', 'Design Systems'].map((cat) => (
            <button
              key={cat}
              onClick={() => setBlogSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                blogSelectedCategory === cat
                  ? 'bg-gradient-to-tr from-violet-600 to-fuchsia-600 text-white border-transparent shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                  : 'bg-violet-950/10 border-violet-900/30 text-violet-300 hover:border-violet-600/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Post Cards Grid */}
        {blogPostsData.filter(post => {
          const matchesCategory = blogSelectedCategory === 'All' || post.category === blogSelectedCategory;
          const matchesSearch = blogSearchQuery === '' || 
            post.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
            post.tags.some(t => t.toLowerCase().includes(blogSearchQuery.toLowerCase()));
          return matchesCategory && matchesSearch;
        }).length === 0 ? (
          <div className="text-center py-16 bg-[#09051d]/40 rounded-3xl border border-violet-950/40">
            <BookOpen className="w-12 h-12 text-violet-400/40 mx-auto mb-3" />
            <h3 className="text-sm font-bold uppercase text-violet-300">No Articles Found</h3>
            <p className="text-xs text-zinc-500 mt-1">Try refining your search terms or selecting a different category channel.</p>
          </div>
        ) : (
          <motion.div 
            key={`${blogSelectedCategory}_${blogSearchQuery}`}
            variants={blogContainerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPostsData.filter(post => {
              const matchesCategory = blogSelectedCategory === 'All' || post.category === blogSelectedCategory;
              const matchesSearch = blogSearchQuery === '' || 
                post.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
                post.tags.some(t => t.toLowerCase().includes(blogSearchQuery.toLowerCase()));
              return matchesCategory && matchesSearch;
            }).map((post) => (
              <motion.div 
                key={post.id}
                variants={blogItemVariants}
                onClick={() => handleOpenBlogPost(post)}
                className="group rounded-2xl overflow-hidden border border-violet-500/10 bg-[#09051f]/75 hover:border-violet-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] flex flex-col cursor-pointer transition-all duration-300 h-full relative"
              >
                {/* Decorative glow lines */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />

                <div className="relative h-48 sm:h-52 bg-zinc-950 overflow-hidden">
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-2.5 py-1 rounded-lg bg-black/70 border border-violet-500/20 text-[9px] font-black uppercase tracking-widest text-violet-300">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    {/* Date and Read Time monospaced row */}
                    <div className="flex items-center gap-3 text-zinc-500 font-mono text-[10px] uppercase font-bold mb-2">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-violet-400" /> {post.date}</span>
                      <span className="w-1 h-1 rounded-full bg-zinc-700" />
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-violet-400" /> {post.readTime}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-white group-hover:text-violet-400 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed mt-2.5 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Profile and tags row */}
                  <div className="mt-5 pt-4 border-t border-violet-950/45">
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {post.tags.map(t => (
                        <span key={t} className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-violet-950/30 text-zinc-400 font-semibold uppercase tracking-wider">
                          #{t.replace(' ', '')}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={post.author.avatar} 
                          alt={post.author.name} 
                          className="w-7 h-7 rounded-full object-cover border border-violet-500/20"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wide text-white leading-none">{post.author.name}</p>
                          <p className="text-[8px] text-zinc-500 uppercase leading-none mt-1">{post.author.role}</p>
                        </div>
                      </div>
                      <span className="w-7 h-7 rounded-lg bg-violet-950/30 group-hover:bg-violet-500 text-violet-400 group-hover:text-white flex items-center justify-center transition-all">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* CTA ROCKET BANNER BOX CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
        <div className="relative rounded-3xl overflow-hidden p-[1px] bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 shadow-2xl shadow-purple-500/15">
          <div className="rounded-[23px] bg-gradient-to-r from-[#170a3c] to-[#040114] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-left relative overflow-hidden">
            
            {/* Ambient vector splash */}
            <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-fuchsia-500/10 blur-[90px] pointer-events-none"></div>

            <div className="flex items-center gap-5 z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-none mb-2">
                  Ready to Transform Your Brand?
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-lg">
                  Let's create something extraordinary together. Start your brief accelerator analysis to receive an exact production proposal immediately.
                </p>
              </div>
            </div>

            <a 
              href="#ai-generator"
              className="px-8 py-4 rounded-full bg-white text-[#030013] font-bold text-sm tracking-widest uppercase hover:bg-zinc-200 shadow-xl transition-all cursor-pointer flex items-center gap-2 group flex-shrink-0 z-10"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 text-[#030013] group-hover:translate-x-1.5 transition-transform" />
            </a>

          </div>
        </div>
      </section>

      {/* DEDICATED PREMIUM RENDER SERVER & FREE ASSET VAULT */}
      <PremiumSubscription />

      {/* TRANSPARENT FAQ SECTION */}
      <FAQSection />

      {/* CONTACT DIRECT CHANNEL */}
      <section id="contact" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-purple-950/40 relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-950/20 mb-3">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-violet-400">LET'S CHAT</span>
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight text-white">Direct Project Channel</h2>
          <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">Get into contact with our physical office based in Abeka Tesano, Accra, Ghana, for elite service support.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Metadata information card lists */}
          <div className="md:col-span-4 space-y-4">
            <div className="p-4 rounded-xl bg-[#09051d]/70 border border-violet-950 flex items-start gap-3 transition-colors hover:border-violet-500/25">
              <Mail className="w-5 h-5 text-fuchsia-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase text-zinc-500">EMAIL SUPPORT</div>
                <a href="mailto:magiccreativestudio996@gmail.com" className="text-xs font-bold text-white hover:text-violet-400 hover:underline transition-all">magiccreativestudio996@gmail.com</a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#09051d]/70 border border-violet-950 flex items-start gap-3 transition-colors hover:border-violet-500/25">
              <Phone className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase text-zinc-500">TELEPHONE CHANNEL</div>
                <a href="tel:0542158729" className="text-xs font-bold text-white hover:text-violet-400 hover:underline transition-all">0542158729</a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#09051d]/70 border border-violet-950 flex items-start gap-3 transition-colors hover:border-violet-500/25">
              <svg className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <div className="text-xs font-mono uppercase text-zinc-500">WHATSAPP CHAT</div>
                <a href="https://wa.me/233542158729" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-white hover:text-emerald-400 hover:underline transition-all">0542158729</a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#09051d]/70 border border-violet-950 flex items-start gap-3 transition-colors hover:border-violet-500/25">
              <MapPin className="w-5 h-5 text-fuchsia-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase text-zinc-500">STUDIO ACCREDITATION</div>
                <span className="text-xs font-bold text-white">Abeka Tesano, Accra-Ghana</span>
              </div>
            </div>
          </div>

          {/* Form input messaging */}
          <form onSubmit={handleContactSubmit} className="md:col-span-8 glass-panel rounded-2xl p-6 border border-violet-500/15 relative bg-[#09051f]/80">
            {contactSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400">
                  <Check className="w-6 h-6" />
                </div>
                <div className="text-base font-bold text-white uppercase tracking-wider">Inquiry Transmitted Successfully</div>
                <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
                  We have received your communications parameters and will synchronize with your creative executives within 24 business hours.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-zinc-400 font-mono tracking-wider mb-1">Company Executive Name</label>
                    <input 
                      type="text"
                      className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#040212]/60 focus:bg-[#080424] focus:border-violet-400 text-xs text-white outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      disabled={contactSubmittingState !== 'idle'}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-zinc-400 font-mono tracking-wider mb-1">Electronic Mail Address</label>
                    <input 
                      type="email"
                      className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#040212]/60 focus:bg-[#080424] focus:border-violet-400 text-xs text-white outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      disabled={contactSubmittingState !== 'idle'}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-zinc-400 font-mono tracking-wider mb-1">Transmission Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-violet-950 bg-[#040212]/60 focus:bg-[#080424] focus:border-violet-400 text-xs text-white outline-none transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    disabled={contactSubmittingState !== 'idle'}
                    required
                  />
                </div>

                <motion.button 
                  type="submit"
                  disabled={contactSubmittingState !== 'idle'}
                  layout
                  className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white flex items-center justify-center select-none relative overflow-hidden transition-all duration-300 focus:outline-none ${
                    contactSubmittingState === 'submitting' 
                      ? 'bg-violet-950/60 border border-violet-500/30 cursor-not-allowed text-violet-300' 
                      : contactSubmittingState === 'success'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-xl shadow-emerald-500/25 border border-emerald-500/50 cursor-default text-white'
                        : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 cursor-pointer shadow-lg shadow-violet-700/20 hover:shadow-violet-700/30 hover:-translate-y-0.5'
                  }`}
                  animate={{
                    scale: contactSubmittingState === 'success' ? [1, 1.03, 1] : 1
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <AnimatePresence mode="wait">
                    {contactSubmittingState === 'idle' && (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Transmit Message</span>
                      </motion.div>
                    )}

                    {contactSubmittingState === 'submitting' && (
                      <motion.div
                        key="submitting"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-fuchsia-400" />
                        <span>Syncing Parameters...</span>
                      </motion.div>
                    )}

                    {contactSubmittingState === 'success' && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        className="flex items-center justify-center gap-2"
                        transition={{ type: "spring", stiffness: 450, damping: 15 }}
                      >
                        <Check className="w-4 h-4 text-white stroke-[3px]" />
                        <span>Packet Transmitted!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            )}
          </form>
        </div>

      </section>

      {/* FOOTER SECTION */}
      <footer className="w-full bg-[#02000d]/90 border-t border-purple-950/40 py-12 relative select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Logo element column */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <McsLogo className="w-full h-full text-white" fillColor="#ffffff" starColor="#a78bfa" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-tight text-white leading-none">MAGIC</span>
                <span className="text-[9px] uppercase font-bold text-violet-400 tracking-[0.2em]">Creative Studio</span>
              </div>
            </a>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
              Graphic Design • Video Editing. Turning Ideas Into Visual Masterpieces. We build customized layouts and visual assets impossible to ignore.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <div className="text-xs uppercase font-mono tracking-widest text-white font-extrabold">Quick Links</div>
            <ul className="space-y-1.5 text-xs text-zinc-500 font-medium">
              <li><a href="#home" className="hover:text-[#a78bfa] transition-colors">Home Archive</a></li>
              <li><a href="#services" className="hover:text-[#a78bfa] transition-colors">Digital Services</a></li>
              <li><a href="#premium-server" className="hover:text-[#a78bfa] transition-colors">Premium Server Node</a></li>
              <li><a href="#portfolio" className="hover:text-[#a78bfa] transition-colors">Design Portfolio</a></li>
              <li><a href="#about" className="hover:text-[#a78bfa] transition-colors">About Executives</a></li>
              <li><a href="#contact" className="hover:text-[#a78bfa] transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="text-xs uppercase font-mono tracking-widest text-white font-extrabold">Office Location</div>
            <div className="space-y-2 text-xs text-zinc-500 font-medium">
              <div className="flex items-center gap-2">
                <span className="text-zinc-600 font-mono text-[9px] w-9">EMAIL:</span>
                <a href="mailto:magiccreativestudio996@gmail.com" className="text-zinc-300 hover:text-violet-400 hover:underline transition-colors">magiccreativestudio996@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-zinc-600 font-mono text-[9px] w-9">CALL:</span>
                <a href="tel:0542158729" className="text-zinc-300 hover:text-violet-400 hover:underline transition-colors">0542158729</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-zinc-600 font-mono text-[9px] w-9">WA:</span>
                <a href="https://wa.me/233542158729" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-emerald-400 hover:underline transition-colors">0542158729</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-zinc-600 font-mono text-[9px] w-9">LOC:</span>
                <span className="text-zinc-300">Abeka Tesano, Accra-Ghana</span>
              </div>
            </div>
            
            {/* Social listings */}
            <div className="flex items-center gap-3 mt-3">
              {[
                { network: 'Facebook', icon: 'f', path: '#' },
                { network: 'Instagram', icon: 'i', path: '#' },
                { network: 'TikTok', icon: 't', path: '#' },
                { network: 'YouTube', icon: 'y', path: '#' }
              ].map((soc, idx) => (
                <a 
                  key={idx} 
                  href={soc.path}
                  className="w-8 h-8 rounded-full bg-violet-950/40 border border-violet-500/20 hover:border-violet-400 hover:text-white text-zinc-400 flex items-center justify-center text-xs font-black transition-all"
                  title={`Follow on ${soc.network}`}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* copyright metadata */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-purple-950/25 text-center text-[10px] font-semibold tracking-wider text-zinc-650 uppercase">
          © 2026 MAGIC Creative Studio. All Rights Reserved. ACCELERA REGISTRY.
        </div>
      </footer>

      {/* PORTFOLIO INJECT DETAIL MODAL LIGHT-BOX */}
      <ProjectShowcaseModal
        selectedProject={selectedProject}
        handleCloseProject={handleCloseProject}
        activeImgIdx={activeImgIdx}
        setActiveImgIdx={setActiveImgIdx}
        fullScreenTheater={fullScreenTheater}
        setFullScreenTheater={setFullScreenTheater}
        copiedProjectId={copiedProjectId}
        setCopiedProjectId={setCopiedProjectId}
        setBriefService={setBriefService}
        setBriefDesc={setBriefDesc}
        autoPlay={true}
        autoPlayInterval={4000}
      />

      {/* THEATER VIEW AND MODAL COMPONENT INTEGRATED */}



      {/* BLOG POST DETAIL MODAL LIGHT-BOX */}
      {selectedBlogPost && (
        <div 
          onClick={handleCloseBlogPost}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/92 backdrop-blur-lg flex justify-center items-start p-3 sm:p-4 py-8 sm:py-12 animate-fade-in cursor-zoom-out"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#09051e] border border-violet-500/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.25)] relative block my-auto transition-all duration-300 cursor-default"
          >
            
            {/* Header bar with Back / Return button - STICKY AT TOP */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#050212]/98 border-b border-violet-500/20 backdrop-blur-md sticky top-0 z-40 select-none">
              <button 
                onClick={handleCloseBlogPost}
                className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-violet-600/15 border border-violet-500/40 text-xs font-black uppercase tracking-wider text-violet-200 hover:text-white hover:bg-violet-600/30 hover:border-violet-350 shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] cursor-pointer transition-all duration-300 outline-none"
                title="Return to Main Page"
              >
                <ArrowLeft className="w-4 h-4 text-violet-400 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Return to insights</span>
              </button>

              <button 
                onClick={handleCloseBlogPost}
                className="w-9 h-9 rounded-full bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-violet-600/20 hover:border-violet-350 cursor-pointer transition-all duration-300 outline-none"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Curated Blog Cover illustration */}
            <div className="h-56 sm:h-64 bg-zinc-950 relative overflow-hidden">
              <img 
                src={selectedBlogPost.img} 
                alt={selectedBlogPost.title} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09051e] via-[#09051e]/40 to-transparent pointer-events-none"></div>
              
              {/* Category tag */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-violet-600 text-white border border-violet-500/30 text-[9px] font-black uppercase tracking-widest text-violet-200">
                  {selectedBlogPost.category}
                </span>
              </div>
            </div>

            {/* Article Contents */}
            <div className="p-6 space-y-5 text-left">
              {/* Article metadata facts row */}
              <div className="flex flex-wrap items-center gap-4 text-zinc-500 font-mono text-xs uppercase font-extrabold pb-3 border-b border-[#130b35]/60">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-violet-400" /> {selectedBlogPost.date}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-violet-400" /> {selectedBlogPost.readTime}</span>
              </div>

              {/* Title display */}
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white leading-tight">
                {selectedBlogPost.title}
              </h3>

              {/* Author Badge */}
              <div className="flex items-center gap-3.5 bg-[#07041a]/40 p-3 rounded-2xl border border-violet-500/5 max-w-xs">
                <img 
                  src={selectedBlogPost.author.avatar} 
                  alt={selectedBlogPost.author.name} 
                  className="w-10 h-10 rounded-full object-cover border border-violet-500/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xs font-black uppercase text-white tracking-wide">{selectedBlogPost.author.name}</div>
                  <div className="text-[10px] text-zinc-500 uppercase font-semibold mt-0.5">{selectedBlogPost.author.role}</div>
                </div>
              </div>

              <div className="prose prose-invert max-w-none pt-2 relative">
                {selectedBlogPost.content.split('\n\n').map((para: string, idx: number) => {
                  if (para.startsWith('### ')) {
                    return (
                      <h4 key={idx} className="text-[#a78bfa] text-xs sm:text-sm font-black uppercase tracking-tight mt-6 mb-3 font-mono">
                        {para.replace('### ', '')}
                      </h4>
                    );
                  }
                  if (para.startsWith('- ')) {
                    return (
                      <ul key={idx} className="space-y-1 my-3 list-none pl-1">
                        {para.split('\n').map((li, lidx) => (
                          <li key={lidx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                            <span className="text-violet-500 mt-1.5">•</span>
                            <span>{li.replace('- ', '')}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  
                  // Simple custom markdown bold parser: **text**
                  const boldRegex = /\*\*(.*?)\*\*/g;
                  const parts = para.split(boldRegex);
                  if (parts.length > 1) {
                    return (
                      <p key={idx} className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                        {parts.map((part, pidx) => pidx % 2 === 1 ? <strong key={pidx} className="text-white font-black">{part}</strong> : part)}
                      </p>
                    );
                  }

                  return (
                    <p key={idx} className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* Social actions and tag cloud */}
              <div className="pt-6 border-t border-[#130b35]/60 bg-[#07041a]/50 p-4 rounded-2xl border border-violet-500/10 space-y-4">
                <div className="flex flex-wrap gap-1.5 select-none text-left">
                  {selectedBlogPost.tags.map((t: string) => (
                    <span key={t} className="text-[9px] font-mono px-2.5 py-1 rounded-lg bg-violet-950/25 border border-violet-900/10 text-zinc-400 font-semibold uppercase tracking-wider">
                      #{t.replace(' ', '')}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2 text-violet-400">
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono uppercase tracking-widest font-extrabold flex items-center gap-1">Share Insight</span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Share to X */}
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        `Fascinating insights: "${selectedBlogPost.title}" by @MAGICCreative! 🚀`
                      )}&url=${encodeURIComponent(
                        `${window.location.origin}?blog=${selectedBlogPost.id}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all"
                    >
                      <Twitter className="w-3 h-3 text-violet-400" />
                      <span>X</span>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        `${window.location.origin}?blog=${selectedBlogPost.id}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all"
                    >
                      <Linkedin className="w-3 h-3 text-violet-400" />
                      <span>LinkedIn</span>
                    </a>

                    {/* Copy Link Button */}
                    <button
                      onClick={() => {
                        const shareUrl = `${window.location.origin}?blog=${selectedBlogPost.id}`;
                        navigator.clipboard.writeText(shareUrl).then(() => {
                          setCopiedProjectId('blog_' + selectedBlogPost.id);
                          setTimeout(() => setCopiedProjectId(null), 2000);
                        });
                      }}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-[11px] text-zinc-300 hover:text-white font-medium transition-all cursor-pointer"
                    >
                      {copiedProjectId === 'blog_' + selectedBlogPost.id ? (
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
              </div>

              {/* Close / Action footer button */}
              <div className="pt-4 border-t border-[#130b35] flex items-center justify-end">
                <button 
                  onClick={handleCloseBlogPost}
                  className="px-5 py-2.5 rounded-xl bg-violet-950/25 border border-violet-900/40 hover:border-violet-500/60 hover:text-white text-[11px] font-extrabold uppercase tracking-wider text-violet-300 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Insights Overview</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Elegantly crafted floating 'Back to Top' button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            id="back-to-top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1, translateY: -2, rotate: -15 }}
            whileTap={{ scale: 0.92, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-[100] p-4 rounded-full bg-[#0a0625]/95 border border-violet-500/45 hover:border-fuchsia-500 text-violet-300 hover:text-white shadow-2xl hover:shadow-violet-500/25 backdrop-blur-md cursor-pointer transition-all flex items-center justify-center group"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-1" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

