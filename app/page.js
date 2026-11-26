'use client';

import { useState, useRef } from 'react';

// Reusable Pure SVG Icons (Strict Zero Emojis Policy)
function IconLightning({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function IconCheck({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconCross({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconWarning({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z" />
    </svg>
  );
}

function IconClock({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function IconSparkles({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
    </svg>
  );
}

function IconStar({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function IconGlobe({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  );
}

function IconMail({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function IconWhatsApp({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.462 3.49 1.339 5.008L2 22l5.107-1.339a9.98 9.98 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.845 14.155c-.245.691-1.434 1.321-1.99 1.404-.507.075-1.164.107-1.88-.121-.434-.138-.99-.322-1.703-.63-2.997-1.294-4.954-4.326-5.104-4.525-.15-.199-1.219-1.622-1.219-3.094 0-1.472.771-2.196 1.045-2.495.274-.299.598-.374.797-.374.199 0 .398.002.573.01.184.009.431-.07.674.514.249.598.847 2.07.922 2.22.075.15.125.324.025.523-.1.199-.15.324-.299.499-.15.174-.315.39-.449.523-.15.149-.306.311-.131.61.174.299.776 1.28 1.666 2.073 1.145 1.021 2.11 1.337 2.409 1.487.299.15.474.125.648-.075.175-.199.748-.872.947-1.171.2-.299.399-.249.673-.15.274.1 1.744.822 2.043.972.299.15.498.224.573.349.075.125.075.723-.17 1.414z" />
    </svg>
  );
}

function IconArrowRight({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconArrowDown({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}

function IconRefresh({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
    </svg>
  );
}

function IconWordPress({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.486 2 2 6.486 2 12c0 4.414 2.865 8.16 6.839 9.504.02-.03.04-.06.052-.093l2.846-7.808-1.92-5.263c-.312-.857-.624-1.096-1.171-1.127V7h4.747v.213c-.66.03-.974.27-1.286 1.127l1.928 5.286 1.189-3.486c-.23-.637-.46-1.12-.767-1.12H14.4V7h3.91v.213c-.546.03-.859.27-1.172 1.127l-2.022 5.545 2.825 7.747c.012.032.027.063.045.093C20.135 20.16 23 16.414 23 12c0-5.514-4.486-10-10-10zm0 1.25c4.832 0 8.75 3.918 8.75 8.75 0 2.062-.716 3.96-1.916 5.463L14.73 6.13c.277-.76.55-1.13 1.144-1.13V4.787h-4.38v.213c.594 0 .867.37 1.144 1.13l2.42 6.634-1.503 4.123L9.61 6.13c.277-.76.55-1.13 1.144-1.13V4.787H6.374v.213c.594 0 .867.37 1.144 1.13l4.088 11.205C8.805 16.142 8 14.17 8 12c0-4.832 3.918-8.75 8.75-8.75z" />
    </svg>
  );
}

function IconGauge({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 0 0-10 10c0 4.1 2.5 7.6 6.1 9.1.5.2 1.1-.1 1.2-.6.1-.5-.1-1.1-.6-1.3C5.6 17.8 3.7 15.1 3.7 12a8.3 8.3 0 0 1 16.6 0c0 3.1-1.9 5.8-5 7.2-.5.2-.7.8-.6 1.3.1.5.7.8 1.2.6C19.5 19.6 22 16.1 22 12A10 10 0 0 0 12 2z" />
      <path d="M12 12l3-3" />
    </svg>
  );
}

function IconUsers({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  );
}

function IconBarChart({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
    </svg>
  );
}

function IconServer({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  );
}

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [currency, setCurrency] = useState('BDT'); // 'BDT' or 'USD'
  const [selectedPlan, setSelectedPlan] = useState('Starter Launchpad');
  const [bizName, setBizName] = useState('');
  const [serviceType, setServiceType] = useState('Local Service / Trades');
  const [customCategory, setCustomCategory] = useState('');
  const [heroInput, setHeroInput] = useState('');
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  // Live Speed Benchmark state
  const [speedTestRunning, setSpeedTestRunning] = useState(false);
  const [speedPaceProgress, setSpeedPaceProgress] = useState(100);
  const [speedOldProgress, setSpeedOldProgress] = useState(100);

  // Official verified WhatsApp number (hidden from raw display, pure clickable WhatsApp links)
  const WHATSAPP_RAW = '8801870633866';

  // Touch & Drag Swipe tracking for buttery-smooth horizontal sliding
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isDragging = useRef(false);
  const mouseStartX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchStartX.current - touchEndX;
    const diffY = touchStartY.current - touchEndY;

    // Detect horizontal swipe with directional locking
    if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY) * 1.2) {
      if (diffX > 0) {
        setActivePlanIndex((prev) => Math.min(plans.length - 1, prev + 1));
      } else if (diffX < 0) {
        setActivePlanIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    mouseStartX.current = e.clientX;
  };

  const handleMouseUp = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const diffX = mouseStartX.current - e.clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        setActivePlanIndex((prev) => Math.min(plans.length - 1, prev + 1));
      } else if (diffX < 0) {
        setActivePlanIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  // Multi-Currency Pricing Definitions
  const plans = [
    {
      id: 'starter',
      name: 'Starter Launchpad',
      badge: 'Fast Launch',
      period: '/ one-time',
      tagline: 'Ideal for solo trades, doctors, and single-service businesses.',
      delivery: 'Delivered in 48 Hours',
      motionHighlight: 'Kinetic 1-Tap WhatsApp Micro-Interactions',
      highlight: false,
      prices: {
        BDT: {
          display: '৳2,999',
          btnText: 'Choose Starter (৳2,999)',
          domainNote: 'Bring existing domain or add .com at cost (~৳1,400)',
          hostingNote: '৳0 mandatory hosting fees forever',
        },
        USD: {
          display: '$29',
          btnText: 'Choose Starter ($29)',
          domainNote: 'Bring existing domain or add .com at cost (~$12)',
          hostingNote: '$0 mandatory hosting fees forever',
        },
      },
      features: [
        '1 High-Converting, Mobile-First Landing Page',
        'Kinetic Micro-Interactions & 1-Tap Animated Buttons',
        '1-Click WhatsApp & Direct Phone Call Routing',
        'Sub-Second Speed on Global Edge (Vercel)',
        'Google Search & Maps Location Integration',
        'Delivered & Live in 48 Hours',
      ],
    },
    {
      id: 'growth',
      name: 'Business Growth',
      badge: 'Most Popular',
      period: '/ one-time',
      tagline: 'For established businesses, clinics, and multi-service companies.',
      delivery: 'Ready in 3 to 5 Days',
      motionHighlight: 'Custom Scroll Reveals & Animated Lead Flow',
      highlight: true,
      prices: {
        BDT: {
          display: '৳6,999',
          btnText: 'Choose Business Growth (৳6,999)',
          domainNote: 'Bring existing domain or add .com at cost (~৳1,400)',
          hostingNote: '৳0 mandatory hosting fees forever',
        },
        USD: {
          display: '$69',
          btnText: 'Choose Business Growth ($69)',
          domainNote: 'Bring existing domain or add .com at cost (~$12)',
          hostingNote: '$0 mandatory hosting fees forever',
        },
      },
      features: [
        'Up to 5 Custom High-Converting Pages',
        'Custom Motion Graphics & Scroll-Reveal Visuals',
        'Attention-Grabbing WhatsApp Lead Pulse Buttons',
        'Google Maps Integration & Local SEO Ranking Setup',
        'Lead Inquiry Form with Instant Email Alerts',
        'Sub-Second Load Time on Mobile 4G & 5G Data',
        '1 Month Free Post-Launch Content Updates',
      ],
    },
    {
      id: 'market-leader',
      name: 'Market Leader',
      badge: 'Full Authority',
      period: '/ one-time',
      tagline: 'For high-end clinics, corporate firms, or product catalogs.',
      delivery: 'Priority VIP Delivery',
      motionHighlight: 'Full 3D-Style Kinetic Motion & Catalog Reveals',
      highlight: false,
      prices: {
        BDT: {
          display: '৳14,999',
          btnText: 'Choose Market Leader (৳14,999)',
          domainNote: 'FREE .com Domain Included (1st Year)',
          hostingNote: '৳0 mandatory hosting fees forever',
        },
        USD: {
          display: '$149',
          btnText: 'Choose Market Leader ($149)',
          domainNote: 'FREE .com Domain Included (1st Year)',
          hostingNote: '$0 mandatory hosting fees forever',
        },
      },
      features: [
        'Up to 10 Custom Pages or Full Product Catalog',
        'Full Motion Graphics Suite: 3D-Style Kinetic Visuals',
        'Interactive Product Catalog Reveals & Micro-Storytelling',
        'FREE .com Domain Registration Included for 1st Year',
        'VIP Speed Tuning (Google PageSpeed 98+ Guarantee)',
        'Advanced WhatsApp Product Catalog Routing',
        '3 Months Free Content Updates & Priority Support',
      ],
    },
  ];

  const starterPriceDisplay = currency === 'BDT' ? '৳2,999' : '$29';
  const zeroHostingDisplay = currency === 'BDT' ? '৳0' : '$0';

  const faqs = [
    {
      q: `Why is the starter package only ${starterPriceDisplay}?`,
      a: 'We use high-speed code architectures (Next.js) that eliminate bloated agency overhead, allowing us to offer an accessible, transparent entry price for ambitious entrepreneurs.',
    },
    {
      q: 'Do all packages include custom motion graphics?',
      a: 'Yes. Every Pace Sites package comes with custom 60fps motion graphics, smooth micro-interactions, and scroll reveals engineered directly into the code without slowing down your Google PageSpeed.',
    },
    {
      q: 'How does domain registration work?',
      a: `For Starter (${currency === 'BDT' ? '৳2,999' : '$29'}) and Business Growth (${currency === 'BDT' ? '৳6,999' : '$69'}), you can connect your existing domain or we can register a brand-new .com domain for you at actual registry cost. For Market Leader (${currency === 'BDT' ? '৳14,999' : '$149'}), a free .com domain is included.`,
    },
    {
      q: 'Are there any hidden monthly or yearly server bills?',
      a: `Zero. We deploy your website on global cloud edge infrastructure (Vercel/Cloudflare) with ${zeroHostingDisplay} mandatory monthly or yearly hosting fees.`,
    },
    {
      q: 'How do customers contact me from the website?',
      a: 'With one tap, mobile visitors can initiate a direct WhatsApp chat with you or dial your business phone number immediately.',
    },
  ];

  // Run live speed race simulation
  const runSpeedRace = () => {
    if (speedTestRunning) return;
    setSpeedTestRunning(true);
    setSpeedPaceProgress(0);
    setSpeedOldProgress(0);

    // Pace Sites shoots to 100% in 0.8 seconds
    const paceInterval = setInterval(() => {
      setSpeedPaceProgress((prev) => {
        if (prev >= 100) {
          clearInterval(paceInterval);
          return 100;
        }
        return prev + 14;
      });
    }, 60);

    // Old site creeps slowly and stutters to 100% over 5 seconds
    const oldInterval = setInterval(() => {
      setSpeedOldProgress((prev) => {
        if (prev >= 100) {
          clearInterval(oldInterval);
          setSpeedTestRunning(false);
          return 100;
        }
        if (prev > 30 && prev < 45) return prev + 2;
        return prev + 5;
      });
    }, 180);
  };

  const handleOpenModal = (planName, initialBiz = '') => {
    setSelectedPlan(planName);
    if (initialBiz) {
      setBizName(initialBiz);
    }
    setModalOpen(true);
  };

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    handleOpenModal(`Starter Launchpad (${starterPriceDisplay})`, heroInput.trim());
  };

  const generateWhatsAppLink = () => {
    const finalCategory = serviceType === 'Others' ? (customCategory.trim() || 'Custom Business') : serviceType;
    const text = `Hi Pace Sites! I am interested in the ${selectedPlan} for my business "${bizName.trim() || 'My Business'}" (${finalCategory}). Please share details!`;
    return `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-ink selection:bg-cobalt/10 selection:text-cobalt">
      {/* 1. SEAMLESS STICKY HEADER */}
      <header className="sticky top-0 z-50 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo with clean transparent vector */}
          <a href="#" className="flex items-center group py-1">
            <img src="/logo-full.svg" alt="Pace Sites" className="h-7 sm:h-9 w-auto object-contain transition-transform group-hover:scale-[1.02]" />
          </a>

          {/* Desktop Navigation (SiteLift-Style Rhythm) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slateBody">
            <a href="#architecture" className="hover:text-cobalt transition-colors">Architecture</a>
            <a href="#speed-engine" className="hover:text-cobalt transition-colors">Speed Test</a>
            <a href="#advantage" className="hover:text-cobalt transition-colors">The Advantage</a>
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-cobalt transition-colors flex items-center gap-1.5">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-50 text-cobalt border border-blue-100">
                Starts {starterPriceDisplay}
              </span>
            </a>
            <a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a>
          </nav>

          {/* Header Action Buttons (Currency Switcher & WhatsApp CTA) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Pill Switcher */}
            <div className="inline-flex p-0.5 rounded-full bg-slate-200/70 border border-slate-300/60 text-[11px] font-heading font-bold shadow-2xs">
              <button
                onClick={() => setCurrency('BDT')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  currency === 'BDT' ? 'bg-white text-cobalt shadow-xs font-extrabold' : 'text-slate-500 hover:text-ink'
                }`}
              >
                ৳ BDT
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  currency === 'USD' ? 'bg-white text-cobalt shadow-xs font-extrabold' : 'text-slate-500 hover:text-ink'
                }`}
              >
                $ USD
              </button>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent('Hi Pace Sites! I want to build a blazing-fast website.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-full bg-whatsapp hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-[0.98] cursor-pointer whitespace-nowrap hover:shadow-md"
            >
              <IconWhatsApp className="w-3.5 h-3.5 fill-current shrink-0" />
              <span className="hidden sm:inline leading-none">Chat on WhatsApp</span>
              <span className="sm:hidden leading-none">WhatsApp</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden h-9 w-9 rounded-lg text-slateBody hover:bg-surface border border-line flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-line bg-white/98 px-5 py-4 space-y-3 shadow-lg animate-fadeIn">
            <a href="#architecture" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">Architecture</a>
            <a href="#speed-engine" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">Speed Test</a>
            <a href="#advantage" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">The Advantage</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">How It Works</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt flex items-center justify-between">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-cobalt">Starts {starterPriceDisplay}</span>
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">FAQ</a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (SITELIFT-INSPIRED HERO WITH INTERACTIVE QUICK-START BAR) */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden">
        {/* Soft Ambient Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle -z-10" />

        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Subtle Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs text-slate-700 mb-6 shadow-2xs whitespace-nowrap animate-float-gentle">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-heading font-semibold text-ink">48-Hour Rapid Delivery</span>
            <span className="text-slate-300">•</span>
            <span className="text-cobalt font-semibold">Websites from {starterPriceDisplay}</span>
          </div>

          {/* Elevated H1 */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-ink tracking-tight max-w-4xl mx-auto leading-[1.12]">
            Dominate Your Market with a <span className="bg-gradient-to-r from-cobalt via-blue-600 to-cyan-500 bg-clip-text text-transparent">Blazing-Fast</span> Website.
          </h1>

          {/* Value Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slateBody max-w-2xl mx-auto leading-relaxed">
            We engineer custom, mobile-first websites for modern businesses. Guaranteed sub-second load times, {zeroHostingDisplay} mandatory hosting fees, and instant 1-tap WhatsApp lead capture.
          </p>

          {/* SiteLift-Style Interactive Input Bar */}
          <form onSubmit={handleHeroSubmit} className="max-w-xl mx-auto mt-8 p-1.5 sm:p-2 rounded-2xl bg-white border border-slate-200 shadow-lg shadow-slate-200/50 flex flex-col sm:flex-row items-center gap-2">
            <div className="flex-1 w-full flex items-center px-3.5 sm:px-4 py-2 sm:py-0">
              <IconGlobe className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
              <input
                type="text"
                placeholder="Enter your business name or website..."
                value={heroInput}
                onChange={(e) => setHeroInput(e.target.value)}
                suppressHydrationWarning
                className="w-full text-xs sm:text-sm text-ink placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-950 hover:bg-black text-white font-heading font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-[0.98] whitespace-nowrap"
            >
              <span>Get 48h Live Preview</span>
              <IconArrowRight className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </form>

          <p className="text-xs text-slate-400 mt-3 font-medium">
            100% Free WhatsApp consultation • Review your live speed preview before paying anything
          </p>

          {/* SiteLift-Style Continuous 5-Stat Trust Ticker */}
          <div className="mt-12 max-w-4xl mx-auto rounded-2xl bg-white border border-slate-200/90 shadow-card-soft p-4 sm:p-5 grid grid-cols-2 md:grid-cols-5 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="text-center pt-2 md:pt-0">
              <span className="font-heading font-black text-2xl text-cobalt block leading-tight">0.8s</span>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-slate-400 mt-0.5 block">Edge Speed</span>
            </div>
            <div className="text-center pt-2 md:pt-0">
              <span className="font-heading font-black text-2xl text-emerald-600 block leading-tight">48h</span>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-slate-400 mt-0.5 block">Turnaround</span>
            </div>
            <div className="text-center pt-2 md:pt-0">
              <span className="font-heading font-black text-2xl text-ink block leading-tight">100%</span>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-slate-400 mt-0.5 block">Mobile Ready</span>
            </div>
            <div className="text-center pt-2 md:pt-0">
              <span className="font-heading font-black text-2xl text-cyan-600 block leading-tight">{zeroHostingDisplay}</span>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-slate-400 mt-0.5 block">Annual Hosting</span>
            </div>
            <div className="text-center pt-2 md:pt-0 col-span-2 md:col-span-1">
              <span className="font-heading font-black text-2xl text-amber-500 block leading-tight">60fps</span>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-slate-400 mt-0.5 block">Motion Graphics</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE ARCHITECTURE (SITELIFT-INSPIRED BENTO GRID) */}
      <section id="architecture" className="py-16 sm:py-24 border-t border-line bg-white scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs">
              The Architecture
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              Complete High-Converting Engine
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Pace Sites doesn't just build pretty pages. We engineer custom high-speed architectures that turn cold visitors into direct WhatsApp inquiries.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Bento Card 1: Core Web Vitals & Sub-Second Speed (Spans 2 columns on desktop) */}
            <div className="md:col-span-2 p-7 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-cobalt/40 transition-all hover:shadow-card-soft relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-heading font-bold uppercase tracking-wider border border-emerald-200">
                  CORE INFRASTRUCTURE
                </span>
                <span className="text-xs text-slate-400 font-medium">Next.js Edge</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-ink">Sub-Second Edge Infrastructure</h3>
              <p className="mt-2 text-xs sm:text-sm text-slateBody max-w-md leading-relaxed">
                Deployed across global serverless edge networks. Your pages load in under 1 second without bloated database queries or plugin crashes.
              </p>

              {/* Core Web Vitals Visual Metric Strip */}
              <div className="mt-6 grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">LCP Speed</span>
                  <span className="font-heading font-black text-lg text-emerald-600">0.8s</span>
                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center justify-center gap-1">
                    <span>Passed</span>
                    <IconCheck className="w-2.5 h-2.5 text-emerald-700 stroke-[3]" />
                  </span>
                </div>
                <div className="text-center border-x border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Visual Shift</span>
                  <span className="font-heading font-black text-lg text-emerald-600">0.00</span>
                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center justify-center gap-1">
                    <span>Stable</span>
                    <IconCheck className="w-2.5 h-2.5 text-emerald-700 stroke-[3]" />
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Latency</span>
                  <span className="font-heading font-black text-lg text-emerald-600">12ms</span>
                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center justify-center gap-1">
                    <span>Instant</span>
                    <IconCheck className="w-2.5 h-2.5 text-emerald-700 stroke-[3]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Bento Card 2: 1-Tap WhatsApp Funnel */}
            <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-emerald-500/40 transition-all hover:shadow-card-soft relative group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-heading font-bold uppercase tracking-wider border border-emerald-200">
                    CONVERSION FUNNEL
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-ink">1-Tap WhatsApp Lead Capture</h3>
                <p className="mt-2 text-xs sm:text-sm text-slateBody leading-relaxed">
                  Remove ordering friction entirely. Visitors tap one button to launch a pre-filled WhatsApp chat or dial your phone.
                </p>
              </div>

              <div className="mt-6 p-3 rounded-xl bg-white border border-emerald-200/80 shadow-2xs flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <IconWhatsApp className="w-5 h-5 fill-current" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-ink leading-tight">Instant Lead Routing</p>
                  <p className="text-slate-400 text-[11px]">Zero form friction</p>
                </div>
              </div>
            </div>

            {/* Bento Card 3: 60fps Motion Graphics */}
            <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-blue-400/40 transition-all hover:shadow-card-soft relative group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-cobalt text-[10px] font-heading font-bold uppercase tracking-wider border border-blue-200">
                    MOTION DESIGN
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-ink">60fps Motion Graphics</h3>
                <p className="mt-2 text-xs sm:text-sm text-slateBody leading-relaxed">
                  Engineered kinetic micro-interactions and smooth scroll reveals that command authority without slowing page load.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">Scroll Reveals</span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">Kinetic Buttons</span>
              </div>
            </div>

            {/* Bento Card 4: Lifetime $0 Hosting (Spans 2 columns on desktop) */}
            <div className="md:col-span-2 p-7 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-cobalt/40 transition-all hover:shadow-card-soft relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-heading font-bold uppercase tracking-wider border border-amber-200">
                  LIFETIME SAVINGS
                </span>
                <span className="text-xs text-slate-400 font-medium">Global Serverless</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-ink">Zero Mandatory Hosting Bills Forever</h3>
              <p className="mt-2 text-xs sm:text-sm text-slateBody max-w-md leading-relaxed">
                Traditional agencies charge $100–$250 yearly server maintenance. We deploy your site on global edge clouds with {zeroHostingDisplay} mandatory hosting fees.
              </p>

              {/* Cost Comparison Pill */}
              <div className="mt-5 inline-flex items-center gap-3 p-2.5 px-4 rounded-xl bg-white border border-slate-200 text-xs">
                <span className="text-rose-500 font-medium line-through">Traditional: $120/yr</span>
                <IconArrowRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <span className="text-emerald-700 font-bold font-heading">Pace Sites: {zeroHostingDisplay} Lifetime Cloud Hosting</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFORMANCE BENCHMARK (HIGH-TECH SPEED RACE VISUAL REFERENCING USER PHOTO) */}
      <section id="speed-engine" className="py-16 sm:py-24 border-t border-line bg-surface/40 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs inline-flex items-center gap-1.5">
              <IconLightning className="w-3.5 h-3.5 text-cobalt" />
              <span>Live Speed Test</span>
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              Built for Speed. Engineered for Sales.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Compare a traditional bloated agency website against our high-speed engine running on mobile data networks.
            </p>
          </div>

          {/* Interactive Benchmark Cards Container */}
          <div className="max-w-3xl mx-auto">
            {/* Top Interactive Trigger Capsule Button with Soft Blue Radial Halo */}
            <div className="flex justify-center mb-10">
              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur-md opacity-40 group-hover:opacity-75 transition duration-500" />
                <button
                  onClick={runSpeedRace}
                  disabled={speedTestRunning}
                  className="relative px-6 py-3.5 rounded-full bg-slate-950 hover:bg-black text-white font-heading font-semibold text-xs sm:text-sm flex items-center gap-3 transition-all cursor-pointer shadow-xl active:scale-[0.98]"
                >
                  <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <IconRefresh className={`w-3.5 h-3.5 text-cyan-300 ${speedTestRunning ? 'animate-spin' : ''}`} />
                  </span>
                  <span className="tracking-wide">
                    {speedTestRunning ? 'Running Live Speed Race...' : 'Re-Run Live Mobile Speed Test'}
                  </span>
                  <IconArrowRight className="w-4 h-4 text-cyan-400" />
                </button>
              </div>
            </div>

            {/* Card 1: Pace Sites Engine (Global Edge) */}
            <div className="rounded-3xl bg-white border-2 border-emerald-400/90 p-5 sm:p-7 shadow-lg shadow-emerald-500/5 relative transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10">
              {/* Top Row: Logo + Title + Status Pill */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center p-2.5 shrink-0">
                    <img src="/logo-mark.svg" alt="Pace Sites" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-base sm:text-lg text-ink leading-tight">
                      Pace Sites Engine
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">(Global Edge)</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-800 text-[11px] sm:text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live & Optimized</span>
                  <IconCheck className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
                </div>
              </div>

              {/* Middle Row: Progress Bar + Number Card */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6">
                <div className="flex-1">
                  <div className="w-full h-7 rounded-full bg-slate-100 p-1 relative overflow-hidden flex items-center shadow-inner">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-400 rounded-full transition-all duration-150 flex items-center pl-2"
                      style={{ width: `${Math.max(8, speedPaceProgress)}%` }}
                    >
                      <IconLightning className="w-3.5 h-3.5 text-white shrink-0" />
                    </div>
                  </div>
                </div>

                <div className="p-3 sm:px-6 sm:py-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-100 text-center shrink-0 min-w-[130px]">
                  <span className="font-heading font-black text-3xl sm:text-4xl text-emerald-700 block tracking-tight leading-none">
                    {speedPaceProgress >= 100 ? '0.8s' : `${(speedPaceProgress * 0.008).toFixed(1)}s`}
                  </span>
                  <span className="text-[11px] font-medium text-slate-600 mt-1 block">
                    Page Loaded & Live
                  </span>
                </div>
              </div>

              {/* Bottom Row: PageSpeed + Bounce Metrics */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between sm:justify-start sm:gap-8 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <IconGauge className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>Google PageSpeed: <strong className="font-heading font-bold text-emerald-600">99/100</strong></span>
                </div>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <div className="flex items-center gap-2">
                  <IconUsers className="w-4 h-4 text-slate-700 shrink-0" />
                  <span><strong className="font-heading font-bold text-emerald-600">0%</strong> Visitor Bounce</span>
                </div>
              </div>
            </div>

            {/* Middle VS Divider */}
            <div className="relative flex items-center justify-center my-6 sm:my-7">
              <div className="border-t border-slate-200 w-full absolute" />
              <span className="relative z-10 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-heading font-black text-cobalt shadow-xs tracking-wider">
                VS
              </span>
            </div>

            {/* Card 2: Traditional Agency / WordPress Site */}
            <div className="rounded-3xl bg-white border-2 border-rose-300/90 p-5 sm:p-7 shadow-lg shadow-rose-500/5 relative transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/10">
              {/* Top Row: WordPress Logo + Title + Status Pill */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center p-2 shrink-0 text-slate-800">
                    <IconWordPress className="w-8 h-8 text-slate-800" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-base sm:text-lg text-ink leading-tight">
                      Traditional Agency /
                    </h3>
                    <p className="font-heading font-extrabold text-base sm:text-lg text-ink leading-tight">
                      WordPress Site
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100/90 text-rose-800 text-[11px] sm:text-xs font-semibold">
                  <IconWarning className="w-3.5 h-3.5 text-rose-600" />
                  <span>Slow & High Bounce</span>
                </div>
              </div>

              {/* Middle Row: Progress Bar + Number Card */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6">
                <div className="flex-1">
                  <div className="w-full h-7 rounded-full bg-slate-100 p-1 relative overflow-hidden flex items-center shadow-inner">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all duration-200"
                      style={{ width: `${Math.min(100, Math.max(8, speedOldProgress))}%` }}
                    />
                  </div>
                </div>

                <div className="p-3 sm:px-6 sm:py-3.5 rounded-2xl bg-rose-50/80 border border-rose-100 text-center shrink-0 min-w-[130px] relative">
                  <span className="absolute top-2 right-2.5 text-rose-400">
                    <IconCross className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-heading font-black text-3xl sm:text-4xl text-rose-600 block tracking-tight leading-none">
                    {speedOldProgress >= 100 ? '5.4s' : `${(speedOldProgress * 0.054).toFixed(1)}s`}
                  </span>
                  <span className="text-[11px] font-medium text-slate-600 mt-1 block">
                    Customer Left Site
                  </span>
                </div>
              </div>

              {/* Bottom Row: PageSpeed + Drop-off Metrics */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between sm:justify-start sm:gap-8 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <IconGauge className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>Google PageSpeed: <strong className="font-heading font-bold text-rose-600">38/100</strong></span>
                </div>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <div className="flex items-center gap-2">
                  <IconBarChart className="w-4 h-4 text-slate-700 shrink-0" />
                  <span><strong className="font-heading font-bold text-rose-600">53%</strong> Drop-off Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE ADVANTAGE COMPARISON MATRIX (SITELIFT-INSPIRED MATRIX) */}
      <section id="advantage" className="py-16 sm:py-24 border-t border-line bg-white scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs">
              The Pace Sites Advantage
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              Stop Buying Slow Websites. Start Buying Results.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              See how our specialized high-speed studio stacks up against outdated options.
            </p>
          </div>

          <div className="max-w-4xl mx-auto overflow-x-auto">
            <div className="min-w-[600px] rounded-3xl border border-slate-200 bg-white shadow-card-soft overflow-hidden">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80">
                    <th className="py-4 px-6 font-heading font-bold text-ink">Capabilities</th>
                    <th className="py-4 px-4 font-heading font-semibold text-slate-500">Traditional Agency</th>
                    <th className="py-4 px-4 font-heading font-semibold text-slate-500">DIY / WordPress</th>
                    <th className="py-4 px-6 font-heading font-bold text-cobalt bg-blue-50/50">Pace Sites Engine</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-4 px-6 font-medium text-ink">Sub-Second Load Time</td>
                    <td className="py-4 px-4 text-slate-400">4–6s Lag</td>
                    <td className="py-4 px-4 text-slate-400">3–5s Lag</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/20 flex items-center gap-1.5">
                      <IconCheck className="w-4 h-4 text-emerald-600" />
                      <span>&lt;0.8s Global Edge</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-ink">Delivery Turnaround</td>
                    <td className="py-4 px-4 text-slate-400">3–4 Weeks</td>
                    <td className="py-4 px-4 text-slate-400">Weeks of trial</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/20 flex items-center gap-1.5">
                      <IconCheck className="w-4 h-4 text-emerald-600" />
                      <span>48–72 Hours</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-ink">Mandatory Annual Hosting</td>
                    <td className="py-4 px-4 text-slate-400">$100–$250/yr</td>
                    <td className="py-4 px-4 text-slate-400">$60–$150/yr</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/20 flex items-center gap-1.5">
                      <IconCheck className="w-4 h-4 text-emerald-600" />
                      <span>{zeroHostingDisplay} Forever</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-ink">1-Tap WhatsApp Lead Funnel</td>
                    <td className="py-4 px-4 text-slate-400">Rare / Clunky</td>
                    <td className="py-4 px-4 text-slate-400">Extra Plugin</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/20 flex items-center gap-1.5">
                      <IconCheck className="w-4 h-4 text-emerald-600" />
                      <span>Built-in Native</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-ink">60fps Motion Graphics</td>
                    <td className="py-4 px-4 text-slate-400">Expensive Add-on</td>
                    <td className="py-4 px-4 text-slate-400">Slows down site</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/20 flex items-center gap-1.5">
                      <IconCheck className="w-4 h-4 text-emerald-600" />
                      <span>Included in All Plans</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS (SIMPLE 3-STEP PROCESS) */}
      <section id="how-it-works" className="py-16 sm:py-24 border-t border-line bg-surface/30 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="px-3.5 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-heading font-bold uppercase tracking-wider">
              Simple 3-Step Journey
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              How Your Site Goes Live in 48 Hours
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              No technical jargon or endless meetings. We do all the coding, tuning, and hosting setup.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="p-7 rounded-3xl bg-white border border-line hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">01</span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-cobalt text-[11px] font-semibold">10 Minutes</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">WhatsApp Brief</h3>
              <p className="mt-2 text-xs sm:text-sm text-slateBody leading-relaxed">
                Send us your business name, services, logo, and requirements via WhatsApp. Zero tech skills or complicated forms required.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-7 rounded-3xl bg-white border border-line hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">02</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">48 Hours</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">Private Live Preview</h3>
              <p className="mt-2 text-xs sm:text-sm text-slateBody leading-relaxed">
                Our engineers code your custom website and send a live preview link to your phone. Review the sub-second speed firsthand.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-7 rounded-3xl bg-white border border-line hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">03</span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-semibold">Ready to Sell</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">Launch & Get Leads</h3>
              <p className="mt-2 text-xs sm:text-sm text-slateBody leading-relaxed">
                We hook up your domain, verify Google search visibility, and hand you full control. Start turning clicks into WhatsApp orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRICING PACKAGES (GENEROUS TOP PADDING, MULTI-CURRENCY, TOUCH SLIDING & SEGMENTED TABS) */}
      <section id="pricing" className="pt-20 sm:pt-28 pb-16 sm:pb-24 border-t border-line bg-white scroll-mt-28 sm:scroll-mt-36">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs inline-flex items-center gap-1.5 mb-3">
              <IconSparkles className="w-3.5 h-3.5 text-cobalt" />
              <span>Transparent Pricing</span>
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-2">
              One-Time Packages • Zero Hidden Fees
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Choose your package with transparent one-time pricing and lifetime {zeroHostingDisplay} hosting.
            </p>

            {/* Currency Selector Pill */}
            <div className="mt-6 flex justify-center items-center gap-3">
              <span className="text-xs font-medium text-slate-500">Currency:</span>
              <div className="inline-flex p-1 rounded-xl bg-slate-200/80 shadow-inner">
                <button
                  onClick={() => setCurrency('BDT')}
                  className={`py-1.5 px-3.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                    currency === 'BDT' ? 'bg-white text-cobalt shadow-xs' : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  ৳ BDT
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`py-1.5 px-3.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                    currency === 'USD' ? 'bg-white text-cobalt shadow-xs' : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  $ USD
                </button>
              </div>
            </div>

            {/* Clean Mobile Plan Segment Tabs (Swipe or Tap to Slide) */}
            <div className="lg:hidden mt-6 flex justify-center px-2">
              <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/90 max-w-sm w-full shadow-inner">
                {plans.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActivePlanIndex(idx)}
                    className={`flex-1 py-2.5 px-2 rounded-xl text-xs font-heading font-bold transition-all duration-300 cursor-pointer ${
                      activePlanIndex === idx
                        ? 'bg-white text-cobalt shadow-sm ring-1 ring-slate-200'
                        : 'text-slate-600 hover:text-ink'
                    }`}
                  >
                    {p.name.split(' ')[0]} <span className="text-slate-400 font-normal">({p.prices[currency].display})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* PRICING CARDS CONTAINER (WITH TOUCH SWIPE & KINETIC SLIDING) */}
          <div className="max-w-6xl mx-auto overflow-hidden">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={() => { isDragging.current = false; }}
              className="pricing-carousel-track flex lg:grid lg:grid-cols-3 gap-0 lg:gap-8 transition-transform duration-500 ease-out select-none cursor-grab active:cursor-grabbing"
              style={{
                transform: `translateX(-${activePlanIndex * 100}%)`,
              }}
            >
              {plans.map((plan, idx) => {
                const planPriceData = plan.prices[currency];
                const isSelected = activePlanIndex === idx;
                return (
                  <div
                    key={plan.id}
                    className="w-full shrink-0 px-2 sm:px-4 lg:w-auto lg:px-0 lg:shrink transition-all duration-300"
                  >
                    <div
                      className={`h-full rounded-3xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                        plan.highlight
                          ? 'border-2 border-cobalt shadow-card-cobalt lg:-translate-y-2'
                          : 'border border-slate-200 shadow-card-soft hover:border-slate-300 hover:shadow-md'
                      } ${
                        isSelected ? 'ring-2 ring-cobalt/30 scale-[1.01] lg:scale-100' : 'opacity-85 lg:opacity-100'
                      }`}
                    >
                      {/* Top Badge */}
                      {plan.highlight && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                          <span className="font-heading text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-cobalt text-white shadow-xs flex items-center gap-1">
                            <IconStar className="w-3 h-3 text-amber-300" />
                            <span>{plan.badge}</span>
                          </span>
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-heading font-bold text-xl text-ink">{plan.name}</h3>
                          {!plan.highlight && (
                            <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-slateMuted">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-slateBody">{plan.tagline}</p>

                        {/* Motion Graphics Deliverable Highlight */}
                        <div className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[11px] text-emerald-800 font-semibold shadow-2xs">
                          <IconSparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{plan.motionHighlight}</span>
                        </div>

                        {/* Transparent Pricing Block */}
                        <div className="mt-5 mb-6 pb-6 border-b border-line">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-heading font-extrabold text-4xl text-ink tracking-tight">{planPriceData.display}</span>
                            <span className="text-xs text-slateMuted font-medium">{plan.period}</span>
                          </div>
                          <p className="text-[11px] text-cobalt mt-1.5 font-semibold flex items-center gap-1">
                            <IconLightning className="w-3.5 h-3.5 text-cobalt" />
                            <span>{plan.delivery}</span>
                          </p>
                          <div className="mt-3 space-y-1.5 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            <p className="flex items-center gap-1.5">
                              <IconGlobe className="w-3.5 h-3.5 text-cobalt shrink-0" />
                              <span>{planPriceData.domainNote}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <IconLightning className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{planPriceData.hostingNote}</span>
                            </p>
                          </div>
                        </div>

                        {/* Feature Checklist */}
                        <ul className="space-y-3 text-xs sm:text-sm text-slateBody mb-8">
                          {plan.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5">
                              <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                                <IconCheck className="w-3 h-3 text-emerald-600" />
                              </span>
                              <span className={`leading-snug ${fIdx === 1 ? 'font-semibold text-ink' : ''}`}>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => handleOpenModal(`${plan.name} (${planPriceData.display})`)}
                        className={`w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer active:scale-[0.98] flex items-center justify-center gap-1.5 ${
                          plan.highlight
                            ? 'bg-cobalt hover:bg-blue-700 text-white shadow-sm'
                            : plan.id === 'starter'
                            ? 'bg-amberCta hover:bg-amberHover text-ink shadow-xs'
                            : 'bg-surface hover:bg-slate-100 border border-slate-300 text-ink'
                        }`}
                      >
                        <span>{planPriceData.btnText}</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-24 border-t border-line bg-surface/30 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">FAQ</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-line bg-white p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-colors">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-heading font-semibold text-sm sm:text-base text-ink cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-cobalt font-bold text-base transition-transform duration-200">{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && (
                  <p className="mt-3 text-xs sm:text-sm text-slateBody leading-relaxed border-t border-line pt-3 animate-fadeIn">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONVERSION BANNER (SITELIFT-STYLE AMBIENT DARK GLOW) */}
      <section className="py-16 sm:py-24 bg-slate-950 text-white text-center relative overflow-hidden">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-heading font-semibold uppercase tracking-wider mb-5 border border-white/10">
            <IconLightning className="w-3.5 h-3.5 text-cyan-300" />
            <span>Rapid 48-Hour Delivery</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl leading-tight">Ready to upgrade your business with a blazing-fast website?</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">Get your site live in 48 hours starting at just {starterPriceDisplay}.</p>
          <a
            href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent('Hi Pace Sites! I am ready to get started.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 px-8 py-4 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-md cursor-pointer hover:shadow-xl active:scale-[0.99] inline-flex items-center gap-2"
          >
            <span>Chat with Us on WhatsApp</span>
            <IconArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 10. GLOBAL FOOTER (CLEAN CLICKABLE WHATSAPP, NO VISIBLE RAW NUMBERS) */}
      <footer className="py-12 border-t border-line bg-white text-xs text-slateBody">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 pb-10 border-b border-line">
            {/* Col 1: Brand Info */}
            <div className="md:col-span-2">
              <img src="/logo-full.svg" alt="Pace Sites" className="h-8 w-auto object-contain mb-3" />
              <p className="text-xs text-slateBody max-w-sm leading-relaxed">
                Pace Sites is a specialized web design agency engineered for modern businesses, trades, clinics, and entrepreneurs worldwide. Sub-second speed, 60fps motion graphics, {zeroHostingDisplay} hosting bills, and 48-hour delivery.
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div>
              <p className="font-heading font-bold text-sm text-ink mb-3">Navigation</p>
              <ul className="space-y-2 text-xs">
                <li><a href="#architecture" className="hover:text-cobalt transition-colors">Architecture</a></li>
                <li><a href="#speed-engine" className="hover:text-cobalt transition-colors">Speed Test</a></li>
                <li><a href="#advantage" className="hover:text-cobalt transition-colors">The Advantage</a></li>
                <li><a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a></li>
                <li><a href="#pricing" className="hover:text-cobalt transition-colors">Pricing Packages</a></li>
                <li><a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Col 3: Direct Contact (Pure Clickable Options, No Raw Digits) */}
            <div>
              <p className="font-heading font-bold text-sm text-ink mb-3">Direct Contact</p>
              <ul className="space-y-2.5 text-xs text-slateBody">
                <li className="flex items-center gap-2">
                  <IconWhatsApp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <a href={`https://wa.me/${WHATSAPP_RAW}`} target="_blank" rel="noopener noreferrer" className="hover:text-cobalt font-semibold text-emerald-600">
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <IconMail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <a href="mailto:hello@pacesites.com" className="hover:text-cobalt">hello@pacesites.com</a>
                </li>
                <li className="flex items-center gap-2 text-slateMuted">
                  <IconClock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Mon – Sat: 9 AM – 9 PM UTC</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slateMuted text-center sm:text-left">
            <p>© 2026 Pace Sites. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="mailto:hello@pacesites.com" className="hover:text-cobalt">Email</a>
              <a href={`https://wa.me/${WHATSAPP_RAW}`} target="_blank" rel="noopener noreferrer" className="hover:text-cobalt">WhatsApp Direct</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 11. WHATSAPP INQUIRY MODAL WITH DYNAMIC WRITING BLOCK FOR OTHERS */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-line">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-lg text-ink">Start Your Website</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="w-7 h-7 rounded-lg text-slateMuted hover:text-ink hover:bg-slate-100 flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Close modal"
              >
                <IconCross className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slateBody mb-4">
              Selected Package: <strong className="text-cobalt">{selectedPlan}</strong>
            </p>

            <div className="space-y-3.5 text-left text-xs">
              <div>
                <label className="block font-medium text-ink mb-1">Your Business Name</label>
                <input
                  type="text"
                  placeholder="e.g., Nova Dental Clinic / Apex Studio"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  suppressHydrationWarning
                  className="w-full p-2.5 rounded-lg border border-line focus:outline-cobalt text-xs bg-white text-ink"
                />
              </div>

              <div>
                <label className="block font-medium text-ink mb-1">Industry / Category</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-line focus:outline-cobalt text-xs bg-white text-ink"
                >
                  <option value="Local Service / Trades">Local Service / Trades</option>
                  <option value="Medical / Dental / Clinic">Medical / Dental / Clinic</option>
                  <option value="E-Commerce / Fashion / Shop">E-Commerce / Fashion / Shop</option>
                  <option value="Restaurant / Cafe / Food">Restaurant / Cafe / Food</option>
                  <option value="Corporate / Consultancy">Corporate / Consultancy</option>
                  <option value="Others">Others (Type your industry below)</option>
                </select>
              </div>

              {/* Dynamic Writing Block for 'Others' option */}
              {serviceType === 'Others' && (
                <div className="pt-0.5 animate-fadeIn">
                  <label className="block font-medium text-ink mb-1">Specify Your Industry / Business</label>
                  <input
                    type="text"
                    placeholder="e.g. Photography Studio, Real Estate, Coaching, School..."
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    suppressHydrationWarning
                    className="w-full p-2.5 rounded-lg border border-line focus:outline-cobalt text-xs bg-white text-ink"
                    autoFocus
                  />
                </div>
              )}
            </div>

            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 rounded-xl bg-whatsapp hover:bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm block text-center cursor-pointer"
            >
              <span>Continue to WhatsApp Chat</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
