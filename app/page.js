'use client';

import { useState, useRef, useEffect } from 'react';

// Reusable Pure SVG Icons (Zero Emojis Policy)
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

function IconMapPin({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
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

function IconPhone({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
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

function IconArrowLeft({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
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

function IconPlay({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function IconRocket({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Starter Launchpad (৳2,999)');
  const [bizName, setBizName] = useState('');
  const [serviceType, setServiceType] = useState('Local Service / Trades');
  const [customCategory, setCustomCategory] = useState('');
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  // Live Speed Benchmark state & needle animation
  const [speedTestRunning, setSpeedTestRunning] = useState(false);
  const [speedPaceProgress, setSpeedPaceProgress] = useState(100);
  const [speedOldProgress, setSpeedOldProgress] = useState(100);
  const [activeTab, setActiveTab] = useState('pace'); // 'pace' or 'old'

  // Gesture tracking with directional locking
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);

  const plans = [
    {
      id: 'starter',
      name: 'Starter Launchpad',
      badge: 'Fast Launch',
      price: '৳2,999',
      period: '/ one-time',
      tagline: 'Ideal for solo trades, doctors, and single-service local businesses.',
      delivery: 'Delivered in 48 Hours',
      domainNote: 'Bring existing domain or add .com at cost (~৳1,400)',
      hostingNote: '৳0 mandatory hosting fees forever',
      motionHighlight: 'Kinetic 1-Tap WhatsApp Micro-Interactions',
      highlight: false,
      btnText: 'Choose Starter (৳2,999)',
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
      price: '৳6,999',
      period: '/ one-time',
      tagline: 'For established businesses, clinics, and multi-service companies.',
      delivery: 'Ready in 3 to 5 Days',
      domainNote: 'Bring existing domain or add .com at cost (~৳1,400)',
      hostingNote: '৳0 mandatory hosting fees forever',
      motionHighlight: 'Custom Scroll Reveals & Animated Lead Flow',
      highlight: true,
      btnText: 'Choose Business Growth (৳6,999)',
      features: [
        'Up to 5 Custom High-Converting Pages',
        'Custom Motion Graphics & Scroll-Reveal Visuals',
        'Attention-Grabbing WhatsApp Lead Pulse Buttons',
        'Google Maps Integration & Local SEO Ranking Setup',
        'Lead Inquiry Form with Instant Email Alerts',
        'Sub-Second Load Time on Robi & GP Mobile 4G Data',
        '1 Month Free Post-Launch Content Updates',
      ],
    },
    {
      id: 'market-leader',
      name: 'Market Leader',
      badge: 'Full Authority',
      price: '৳14,999',
      period: '/ one-time',
      tagline: 'For high-end clinics, corporate firms, or product catalogs.',
      delivery: 'Priority VIP Delivery',
      domainNote: 'FREE .com Domain Included (1st Year)',
      hostingNote: '৳0 mandatory hosting fees forever',
      motionHighlight: 'Full 3D-Style Kinetic Motion & Catalog Reveals',
      highlight: false,
      btnText: 'Choose Market Leader (৳14,999)',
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

  const faqs = [
    {
      q: 'Why is the starter package only ৳2,999?',
      a: 'We use high-speed code architectures (Next.js) that eliminate bloated agency overhead, allowing us to offer an accessible, transparent entry price for Bangladeshi entrepreneurs.',
    },
    {
      q: 'Do all packages include custom motion graphics?',
      a: 'Yes! Every Pace Sites package comes with custom 60fps motion graphics, smooth micro-interactions, and scroll reveals engineered directly into the code without slowing down your Google PageSpeed.',
    },
    {
      q: 'How does domain registration work?',
      a: 'For Starter (৳2,999) and Business Growth (৳6,999), you can connect your existing domain or we can register a brand-new .com domain for you at actual registry cost (~৳1,400). For Market Leader (৳14,999), a free .com domain is included.',
    },
    {
      q: 'Are there any hidden monthly or yearly server bills?',
      a: 'Zero. We deploy your website on global cloud infrastructure (Vercel/Cloudflare) with ৳0 mandatory monthly or yearly hosting fees.',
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
        if (prev > 30 && prev < 45) return prev + 2; // simulated buffer lag
        return prev + 5;
      });
    }, 180);
  };

  const handleOpenModal = (planName) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  const generateWhatsAppLink = () => {
    const finalCategory = serviceType === 'Others' ? (customCategory.trim() || 'Custom Business') : serviceType;
    const text = `Hi Pace Sites! I am interested in the ${selectedPlan} for my business "${bizName.trim() || 'My Business'}" (${finalCategory}). Please share details!`;
    return `https://wa.me/8801700000000?text=${encodeURIComponent(text)}`;
  };

  // Touch Swipe handlers with horizontal direction locking
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;
    // Only trigger if horizontal swipe is clearly dominant
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
      if (diffX > 0 && activePlanIndex < plans.length - 1) {
        setActivePlanIndex((prev) => prev + 1);
      } else if (diffX < 0 && activePlanIndex > 0) {
        setActivePlanIndex((prev) => prev - 1);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-ink selection:bg-cobalt/10 selection:text-cobalt">
      {/* 1. SEAMLESS STICKY HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line shadow-xs">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo with clean transparent vector */}
          <a href="#" className="flex items-center group py-1">
            <img src="/logo-full.svg" alt="Pace Sites" className="h-7 sm:h-9 w-auto object-contain transition-transform group-hover:scale-[1.02]" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slateBody">
            <a href="#speed-engine" className="hover:text-cobalt transition-colors">Speed Engine</a>
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-cobalt transition-colors flex items-center gap-1.5">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-50 text-cobalt border border-blue-100">
                Starts ৳2,999
              </span>
            </a>
            <a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a>
          </nav>

          {/* Header Action Buttons (Pixel-Perfect Alignment) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleOpenModal('Header WhatsApp Inquiry')}
              className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-full bg-whatsapp hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-[0.98] cursor-pointer whitespace-nowrap hover:shadow-md"
            >
              <IconWhatsApp className="w-3.5 h-3.5 fill-current shrink-0" />
              <span className="hidden sm:inline leading-none">Chat on WhatsApp</span>
              <span className="sm:hidden leading-none">WhatsApp</span>
            </button>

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
            <a href="#speed-engine" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">Speed Engine</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">How It Works</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt flex items-center justify-between">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-cobalt">Starts ৳2,999</span>
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">FAQ</a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-10 pb-14 sm:pt-20 sm:pb-20 overflow-hidden">
        {/* Soft Ambient Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle -z-10" />

        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Animated Floating Delivery Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-6 shadow-2xs whitespace-nowrap animate-float-gentle">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-heading font-semibold text-ink">48-Hour Rapid Delivery</span>
            <span className="text-slate-300">•</span>
            <span className="text-cobalt font-semibold">Websites from ৳2,999</span>
          </div>

          {/* Elevated H1 */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-ink tracking-tight max-w-4xl mx-auto leading-[1.14]">
            High-Converting Websites, Built in <span className="text-cobalt">48 Hours</span>.
          </h1>

          {/* Value Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slateBody max-w-2xl mx-auto leading-relaxed">
            We engineer custom, mobile-first websites for growing businesses in Bangladesh. Guaranteed sub-second load times, ৳0 mandatory hosting fees, and instant 1-tap WhatsApp lead capture.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => handleOpenModal('Starter Launchpad (৳2,999)')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm active:scale-[0.99] cursor-pointer hover:shadow-md flex items-center justify-center gap-2"
            >
              <span>Claim Starter Package (৳2,999)</span>
              <IconArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#pricing"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Compare Packages</span>
              <IconArrowDown className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

          {/* Floating WhatsApp Lead Notification Motion Graphic (Desktop preview) */}
          <div className="hidden lg:flex items-center gap-3 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-line shadow-card-soft animate-float-reverse absolute top-8 right-4 max-w-xs text-left">
            <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <IconWhatsApp className="w-4 h-4 fill-current" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-ink leading-tight">New Client Inquiry</p>
              <p className="text-slateMuted text-[11px] truncate">"Dr. Rahman booked Starter ৳2,999"</p>
            </div>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold ml-auto shrink-0">Just now</span>
          </div>

          {/* Metrics Trust Bar (Hollow Geometric Zeros & Smooth Hover Lifts) */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-cobalt/40 transition-all hover:-translate-y-1 hover:shadow-xs group">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-cobalt block tracking-tight group-hover:scale-105 transition-transform origin-left">0.8s</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Load Speed on 4G</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-emerald-500/40 transition-all hover:-translate-y-1 hover:shadow-xs group">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-600 block tracking-tight group-hover:scale-105 transition-transform origin-left">100%</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Mobile Optimized</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-ink/40 transition-all hover:-translate-y-1 hover:shadow-xs group">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-ink block tracking-tight group-hover:scale-105 transition-transform origin-left">৳0</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Annual Server Bills</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-cyanAccent/40 transition-all hover:-translate-y-1 hover:shadow-xs group">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-cyanAccent block tracking-tight group-hover:scale-105 transition-transform origin-left">48h</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Delivery Turnaround</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPEED ENGINE & PERFORMANCE BENCHMARK (HIGH-TECH STUDIO SHOWCASE) */}
      <section id="speed-engine" className="py-16 sm:py-24 border-t border-line bg-surface/50 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 inline-flex items-center gap-1.5 shadow-2xs">
              <IconLightning className="w-3.5 h-3.5 text-cobalt" />
              <span>Performance Benchmark</span>
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              Built for Speed. Engineered for Sales.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Compare a traditional bloated agency website against our high-speed engine running on Bangladeshi 4G networks.
            </p>

            {/* Interactive Live Speed Race Trigger Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={runSpeedRace}
                disabled={speedTestRunning}
                className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-line text-ink font-heading font-semibold text-xs shadow-xs flex items-center gap-2 cursor-pointer transition-all active:scale-[0.98] hover:shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <IconPlay className="w-3 h-3 text-cobalt" />
                <span>{speedTestRunning ? 'Running Live 4G Speed Race...' : 'Re-Run Live Mobile 4G Speed Test'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Live Speed Race Progress Monitor */}
          <div className="max-w-3xl mx-auto mb-12 p-5 sm:p-6 rounded-2xl bg-white border border-line shadow-card-soft">
            {/* Race Item 1: Pace Sites */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <span className="flex items-center gap-1.5 text-ink font-semibold">
                  <span className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <IconLightning className="w-3.5 h-3.5" />
                  </span>
                  <span>Pace Sites Engine (Next.js Edge)</span>
                </span>
                <span className="text-emerald-700 font-heading font-bold flex items-center gap-1">
                  <span>{speedPaceProgress >= 100 ? '0.8s — Page Loaded & Live' : `${(speedPaceProgress * 0.008).toFixed(1)}s`}</span>
                  {speedPaceProgress >= 100 && <IconCheck className="w-3.5 h-3.5 text-emerald-600" />}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-cobalt to-emerald-500 rounded-full transition-all duration-150"
                  style={{ width: `${speedPaceProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slateMuted mt-1.5">
                <span>Google PageSpeed: 99/100</span>
                <span className="text-emerald-600 font-semibold">0% Visitor Bounce</span>
              </div>
            </div>

            {/* Race Item 2: Traditional Old Site */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-2">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <span className="w-5 h-5 rounded-md bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <IconClock className="w-3.5 h-3.5" />
                  </span>
                  <span>Traditional Agency / WordPress Site</span>
                </span>
                <span className="text-rose-600 font-heading font-semibold flex items-center gap-1">
                  <span>{speedOldProgress >= 100 ? '5.4s — Customer Left Site' : `${(speedOldProgress * 0.054).toFixed(1)}s Loading...`}</span>
                  {speedOldProgress >= 100 && <IconCross className="w-3.5 h-3.5 text-rose-500" />}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative">
                <div
                  className="h-full bg-rose-400 rounded-full transition-all duration-200"
                  style={{ width: `${speedOldProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slateMuted mt-1.5">
                <span>Google PageSpeed: 38/100</span>
                <span className="text-rose-600 font-semibold">53% Drop-off Rate</span>
              </div>
            </div>
          </div>

          {/* High-Tech Cohesive Comparison Visual Cards */}
          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Card 1: Traditional Old Sites */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-rose-200/90 shadow-card-soft text-slateBody relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-heading font-semibold mb-6">
                  <IconWarning className="w-3.5 h-3.5 text-rose-600" />
                  <span>Traditional Old Sites</span>
                </div>

                <ul className="space-y-3.5 text-xs sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCross className="w-3.5 h-3.5 text-rose-600" />
                    </span>
                    <span><strong>4–6s load time on mobile data:</strong> Visitors bounce before reading your services or prices.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCross className="w-3.5 h-3.5 text-rose-600" />
                    </span>
                    <span><strong>Expensive yearly hosting bills:</strong> Agencies demand ৳5,000–৳10,000 every single year.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCross className="w-3.5 h-3.5 text-rose-600" />
                    </span>
                    <span><strong>Cluttered layouts:</strong> No direct 1-tap WhatsApp or dial buttons for phone inquiries.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCross className="w-3.5 h-3.5 text-rose-600" />
                    </span>
                    <span><strong>Weeks of delays:</strong> 3 to 4 painful weeks with constant excuses and back-and-forth.</span>
                  </li>
                </ul>
              </div>

              {/* Sluggish Preview Visual Card */}
              <div className="mt-8 p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between border border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-rose-500 animate-spin flex items-center justify-center" />
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">Stuck Loading...</span>
                    <span className="text-[11px] text-slate-400">High visitor bounce on mobile 4G</span>
                  </div>
                </div>
                <span className="text-xs font-heading font-bold text-rose-400 px-2.5 py-1 rounded-md bg-rose-950/60 border border-rose-900/50">
                  6s+ Delay
                </span>
              </div>
            </div>

            {/* Card 2: Pace Sites High-Speed Engine */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-cobalt shadow-card-cobalt relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-cobalt text-xs font-heading font-semibold mb-6">
                  <IconLightning className="w-3.5 h-3.5 text-cobalt" />
                  <span>Pace Sites — High-Speed Engine</span>
                </div>

                <ul className="space-y-3.5 text-xs sm:text-sm text-slateBody">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                    <span><strong>Sub-second load time:</strong> Optimized for Grameenphone, Robi, and Banglalink 4G networks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                    <span><strong>৳0 mandatory hosting fees:</strong> Free lifetime deployment on global cloud edge networks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                    <span><strong>1-Tap WhatsApp & Call Buttons:</strong> Pinned micro-interactions for instant customer calls.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <IconCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                    <span><strong>Live in 48 to 72 hours:</strong> Complete custom site delivered so you start selling this week.</span>
                  </li>
                </ul>
              </div>

              {/* High-Speed Visual Showcase with Speedometer & Telecom Badges */}
              <div className="mt-8 p-4 rounded-xl bg-slate-900 text-white border border-slate-800">
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-cyan-400 flex items-center justify-center animate-rocket-bob">
                      <IconRocket className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-white block">Next.js Edge Engine</span>
                      <span className="text-[11px] text-emerald-400">Page loaded in 0.8s</span>
                    </div>
                  </div>
                  <span className="text-xs font-heading font-bold text-emerald-400 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-900/50">
                    &lt;1s Load Time
                  </span>
                </div>

                {/* 4G Network Carrier Tags */}
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>Tested & Tuned for:</span>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">Grameenphone 4G</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">Robi 4G</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">Banglalink 4G</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (SIMPLE 3-STEP PROCESS) */}
      <section id="how-it-works" className="py-16 sm:py-24 border-t border-line bg-white scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-heading font-bold uppercase tracking-wider border border-slate-200">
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
            <div className="p-6 rounded-2xl bg-surface border border-line hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-xs relative group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">01</span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-cobalt text-[11px] font-semibold">10 Minutes</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">WhatsApp Brief</h3>
              <p className="mt-2 text-xs sm:text-sm text-slateBody leading-relaxed">
                Send us your business name, services, logo, and phone number via WhatsApp. Zero tech skills or complicated forms required.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-surface border border-line hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-xs relative group">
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
            <div className="p-6 rounded-2xl bg-surface border border-line hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-xs relative group">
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

      {/* 5. PRICING PACKAGES (WITH KINETIC SLIDING MOTION GRAPHICS & SVG ICONS) */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-line bg-surface/40 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs inline-flex items-center gap-1.5">
              <IconSparkles className="w-3.5 h-3.5 text-cobalt" />
              <span>Motion Graphics Included in All Plans</span>
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              One-Time Packages • Zero Hidden Fees
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Swipe or tap tabs to compare plans with smooth kinetic sliding motion.
            </p>

            {/* Mobile Plan Interactive Sliding Segment Tabs */}
            <div className="lg:hidden mt-6 flex justify-center">
              <div className="inline-flex p-1 rounded-xl bg-slate-200/90 max-w-sm w-full shadow-inner relative">
                {plans.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActivePlanIndex(idx)}
                    className={`flex-1 py-2 px-2 rounded-lg text-xs font-heading font-semibold transition-all duration-300 relative z-10 cursor-pointer ${
                      activePlanIndex === idx
                        ? 'bg-white text-ink shadow-sm'
                        : 'text-slate-600 hover:text-ink'
                    }`}
                  >
                    {p.name.split(' ')[0]} <span className="text-cobalt">({p.price})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Slide Navigation Controls (Chevrons & Swipe Cue) */}
            <div className="lg:hidden flex items-center justify-between max-w-sm mx-auto mt-3 px-2 text-xs text-slateMuted">
              <button
                onClick={() => setActivePlanIndex((prev) => Math.max(0, prev - 1))}
                disabled={activePlanIndex === 0}
                className="p-1.5 px-3 rounded-lg bg-white border border-line disabled:opacity-40 hover:text-cobalt transition-colors flex items-center gap-1 cursor-pointer"
                aria-label="Previous Plan"
              >
                <IconArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <span className="text-[11px] font-medium text-slate-500">Swipe cards to slide</span>
              <button
                onClick={() => setActivePlanIndex((prev) => Math.min(plans.length - 1, prev + 1))}
                disabled={activePlanIndex === plans.length - 1}
                className="p-1.5 px-3 rounded-lg bg-white border border-line disabled:opacity-40 hover:text-cobalt transition-colors flex items-center gap-1 cursor-pointer"
                aria-label="Next Plan"
              >
                <span>Next</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* KINETIC SLIDING CAROUSEL CONTAINER */}
          <div className="max-w-6xl mx-auto overflow-hidden">
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="pricing-carousel-track flex lg:grid lg:grid-cols-3 gap-0 lg:gap-8 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${activePlanIndex * 100}%)`,
              }}
            >
              {plans.map((plan, idx) => {
                const isSelected = activePlanIndex === idx;
                return (
                  <div
                    key={plan.id}
                    className="w-full shrink-0 px-2 sm:px-4 lg:w-auto lg:px-0 lg:shrink transition-all duration-300"
                  >
                    <div
                      className={`h-full rounded-2xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                        plan.highlight
                          ? 'border-2 border-cobalt shadow-card-cobalt lg:-translate-y-2'
                          : 'border border-line shadow-card-soft hover:border-slate-300 hover:shadow-md'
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
                            <span className="font-heading font-extrabold text-4xl text-ink tracking-tight">{plan.price}</span>
                            <span className="text-xs text-slateMuted font-medium">{plan.period}</span>
                          </div>
                          <p className="text-[11px] text-cobalt mt-1.5 font-semibold flex items-center gap-1">
                            <IconLightning className="w-3.5 h-3.5 text-cobalt" />
                            <span>{plan.delivery}</span>
                          </p>
                          <div className="mt-3 space-y-1.5 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                            <p className="flex items-center gap-1.5">
                              <IconGlobe className="w-3.5 h-3.5 text-cobalt shrink-0" />
                              <span>{plan.domainNote}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <IconLightning className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{plan.hostingNote}</span>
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
                        onClick={() => handleOpenModal(`${plan.name} (${plan.price})`)}
                        className={`w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer active:scale-[0.98] flex items-center justify-center gap-1.5 ${
                          plan.highlight
                            ? 'bg-cobalt hover:bg-blue-700 text-white shadow-sm'
                            : plan.id === 'starter'
                            ? 'bg-amberCta hover:bg-amberHover text-ink shadow-xs'
                            : 'bg-surface hover:bg-slate-100 border border-slate-300 text-ink'
                        }`}
                      >
                        <span>{plan.btnText}</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Animated Slide Progress Bar & Pagination Indicator */}
          <div className="lg:hidden max-w-xs mx-auto mt-5">
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-cobalt rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${((activePlanIndex + 1) / plans.length) * 100}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-center gap-2 mt-2.5">
              {plans.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActivePlanIndex(dotIdx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activePlanIndex === dotIdx ? 'w-6 bg-cobalt' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Go to plan ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-24 border-t border-line bg-white scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">FAQ</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-line bg-surface/50 p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-colors">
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

      {/* 7. CONVERSION BANNER (NO LOGO, CLEAN ACCENT) */}
      <section className="py-14 sm:py-20 bg-ink text-white text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-heading font-semibold uppercase tracking-wider mb-5">
            <IconLightning className="w-3.5 h-3.5 text-cyan-300" />
            <span>Rapid 48-Hour Delivery</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl">Ready to upgrade your business with a blazing-fast website?</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">Get your site live in 48 hours starting at just ৳2,999.</p>
          <button
            onClick={() => handleOpenModal('Footer Final Call-to-Action')}
            className="mt-6 px-8 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm cursor-pointer hover:shadow-lg active:scale-[0.99] inline-flex items-center gap-2"
          >
            <span>Chat with Us on WhatsApp</span>
            <IconArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 8. AUTHENTIC BANGLADESHI AGENCY FOOTER (SINGLE BRAND LOGO) */}
      <footer className="py-12 border-t border-line bg-white text-xs text-slateBody">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 pb-10 border-b border-line">
            {/* Col 1: Brand Info */}
            <div className="md:col-span-2">
              <img src="/logo-full.svg" alt="Pace Sites" className="h-8 w-auto object-contain mb-3" />
              <p className="text-xs text-slateBody max-w-sm leading-relaxed">
                Pace Sites is a specialized web design agency engineered for Bangladeshi businesses, trades, clinics, and entrepreneurs. Sub-second speed, 60fps motion graphics, ৳0 hosting bills, and 48-hour delivery.
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div>
              <p className="font-heading font-bold text-sm text-ink mb-3">Navigation</p>
              <ul className="space-y-2 text-xs">
                <li><a href="#speed-engine" className="hover:text-cobalt transition-colors">Speed Engine</a></li>
                <li><a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a></li>
                <li><a href="#pricing" className="hover:text-cobalt transition-colors">Pricing Packages</a></li>
                <li><a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Col 3: Local Contact & Hours */}
            <div>
              <p className="font-heading font-bold text-sm text-ink mb-3">Contact & Support</p>
              <ul className="space-y-2.5 text-xs text-slateBody">
                <li className="flex items-center gap-2">
                  <IconMapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Dhaka, Bangladesh</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconWhatsApp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <a href="https://wa.me/8801700000000" className="hover:text-cobalt font-medium">+880 1700-000000</a>
                </li>
                <li className="flex items-center gap-2">
                  <IconMail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <a href="mailto:hello@pacesites.com" className="hover:text-cobalt">hello@pacesites.com</a>
                </li>
                <li className="flex items-center gap-2 text-slateMuted">
                  <IconClock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Sat – Thu: 10 AM – 8 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slateMuted text-center sm:text-left">
            <p>© 2026 Pace Sites. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="mailto:hello@pacesites.com" className="hover:text-cobalt">Email</a>
              <a href="https://wa.me/8801700000000" className="hover:text-cobalt">WhatsApp Direct</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. WHATSAPP INQUIRY MODAL WITH DYNAMIC WRITING BLOCK FOR OTHERS */}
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
                  placeholder="e.g., Dhaka Interior / Dr. Rahman Clinic"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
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
                  <option value="F-Commerce / Clothing / Shop">F-Commerce / Clothing / Shop</option>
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
