'use client';

import { useState, useRef, useEffect } from 'react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Starter Launchpad (৳2,999)');
  const [bizName, setBizName] = useState('');
  const [serviceType, setServiceType] = useState('Local Service / Trades');
  const [customCategory, setCustomCategory] = useState('');
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  // Live Speed Race Simulator state
  const [speedTestRunning, setSpeedTestRunning] = useState(false);
  const [speedPaceProgress, setSpeedPaceProgress] = useState(100);
  const [speedOldProgress, setSpeedOldProgress] = useState(100);

  // Swipe touch tracking
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const plans = [
    {
      id: 'starter',
      name: 'Starter Launchpad',
      badge: 'Fast Launch',
      price: '৳2,999',
      period: '/ one-time',
      tagline: 'Ideal for solo trades, doctors, and single-service local businesses.',
      delivery: '⚡ Delivered in 48 Hours',
      domainNote: 'Bring existing domain or add .com at cost (~৳1,400)',
      hostingNote: '৳0 mandatory hosting fees forever',
      motionHighlight: 'Kinetic 1-Tap Tap-To-WhatsApp Motion',
      highlight: false,
      btnText: 'Choose Starter (৳2,999)',
      features: [
        '1 High-Converting, Mobile-First Landing Page',
        'Kinetic Micro-Interactions & 1-Tap Animated Buttons',
        '1-Click WhatsApp & Direct Phone Call Buttons',
        'Sub-Second Speed on Global Edge (Vercel)',
        'Google Search & Maps Location Integration',
        'Delivered & Live in 48 Hours',
      ],
    },
    {
      id: 'growth',
      name: 'Business Growth',
      badge: '★ Most Popular',
      price: '৳6,999',
      period: '/ one-time',
      tagline: 'For established businesses, clinics, and multi-service companies.',
      delivery: '⚡ Ready in 3 to 5 Days',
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
      delivery: '⚡ Priority VIP Delivery',
      domainNote: 'FREE .com Domain Included (1st Year)',
      hostingNote: '৳0 mandatory hosting fees forever',
      motionHighlight: 'Full 3D-Style Kinetic Motion & Catalog Reveals',
      highlight: false,
      btnText: 'Choose Market Leader (৳14,999)',
      features: [
        'Up to 10 Custom Pages or Full Product Catalog',
        'Full Motion Graphics Suite: 3D-Style Kinetic Visuals',
        'Interactive Product Catalog Reveals & Dynamic Micro-Storytelling',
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
        return prev + 12;
      });
    }, 70);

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

  // Touch Swipe handlers for mobile carousel sliding
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0 && activePlanIndex < plans.length - 1) {
        setActivePlanIndex((prev) => prev + 1);
      } else if (diff < 0 && activePlanIndex > 0) {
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
            <a href="#features" className="hover:text-cobalt transition-colors">Speed Engine</a>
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
              className="h-[34px] sm:h-[38px] px-3 sm:px-4 rounded-full bg-whatsapp hover:bg-green-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-[0.98] cursor-pointer whitespace-nowrap hover:shadow-md"
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.462 3.49 1.339 5.008L2 22l5.107-1.339a9.98 9.98 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.845 14.155c-.245.691-1.434 1.321-1.99 1.404-.507.075-1.164.107-1.88-.121-.434-.138-.99-.322-1.703-.63-2.997-1.294-4.954-4.326-5.104-4.525-.15-.199-1.219-1.622-1.219-3.094 0-1.472.771-2.196 1.045-2.495.274-.299.598-.374.797-.374.199 0 .398.002.573.01.184.009.431-.07.674.514.249.598.847 2.07.922 2.22.075.15.125.324.025.523-.1.199-.15.324-.299.499-.15.174-.315.39-.449.523-.15.149-.306.311-.131.61.174.299.776 1.28 1.666 2.073 1.145 1.021 2.11 1.337 2.409 1.487.299.15.474.125.648-.075.175-.199.748-.872.947-1.171.2-.299.399-.249.673-.15.274.1 1.744.822 2.043.972.299.15.498.224.573.349.075.125.075.723-.17 1.414z"/>
              </svg>
              <span className="hidden sm:inline leading-none">Chat on WhatsApp</span>
              <span className="sm:hidden leading-none">WhatsApp</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden h-[34px] w-[34px] rounded-lg text-slateBody hover:bg-surface border border-line flex items-center justify-center transition-colors cursor-pointer"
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
          <div className="md:hidden border-b border-line bg-white/98 px-5 py-4 space-y-3 shadow-lg">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">Speed Engine</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">How It Works</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt flex items-center justify-between">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-cobalt">Starts ৳2,999</span>
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">FAQ</a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (WITH MOTION GRAPHICS & FLOATING LIVE LEAD PREVIEW) */}
      <section className="relative pt-10 pb-14 sm:pt-20 sm:pb-20 overflow-hidden">
        {/* Soft Ambient Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle -z-10" />

        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Animated Gentle Floating Delivery Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-6 shadow-2xs whitespace-nowrap animate-float-gentle">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-heading font-semibold text-ink">48-Hour Rapid Delivery</span>
            <span className="text-slate-300">•</span>
            <span className="text-cobalt font-semibold">Websites from ৳2,999</span>
          </div>

          {/* Elevated H1 */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-ink tracking-tight max-w-4xl mx-auto leading-[1.14]">
            High-Converting Websites, Built in <span className="text-cobalt">48 Hours</span>.
          </h1>

          {/* Concise Value Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slateBody max-w-2xl mx-auto leading-relaxed">
            We engineer custom, mobile-first websites for growing businesses in Bangladesh. Guaranteed sub-second load times, ৳0 mandatory hosting fees, and instant 1-tap WhatsApp lead capture.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => handleOpenModal('Starter Launchpad (৳2,999)')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm active:scale-[0.99] cursor-pointer hover:shadow-md"
            >
              Claim Starter Package (৳2,999) →
            </button>
            <a
              href="#pricing"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Compare Packages</span>
              <span>↓</span>
            </a>
          </div>

          {/* Floating WhatsApp Lead Notification Motion Graphic (Desktop preview) */}
          <div className="hidden lg:flex items-center gap-3 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-line shadow-card-soft animate-float-reverse absolute top-8 right-4 max-w-xs text-left">
            <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-whatsapp shrink-0">
              💬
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

      {/* 3. COHESIVE LIGHT-THEME SPEED COMPARISON (SEAMLESS WITH WEBSITE PALETTE) */}
      <section id="features" className="py-16 sm:py-24 border-t border-line bg-surface/50 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100">
              Performance Benchmark
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              Built for Speed. Engineered for Sales.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              See the difference between a sluggish traditional website and our high-speed engine on real mobile data.
            </p>

            {/* Interactive Live Speed Race Trigger */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={runSpeedRace}
                disabled={speedTestRunning}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-line text-ink font-heading font-semibold text-xs shadow-xs flex items-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{speedTestRunning ? 'Testing 4G Speeds...' : '▶ Re-Run Live Mobile 4G Speed Test'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Live Speed Race Bars */}
          <div className="max-w-3xl mx-auto mb-12 p-5 sm:p-6 rounded-2xl bg-white border border-line shadow-card-soft">
            {/* Race Item 1: Pace Sites */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="flex items-center gap-1.5 text-ink font-semibold">
                  <span className="text-emerald-500 font-bold">⚡</span>
                  <span>Pace Sites Engine (Next.js Edge)</span>
                </span>
                <span className="text-emerald-700 font-heading font-bold">
                  {speedPaceProgress >= 100 ? '0.8s — Page Loaded & Live! ✅' : `${(speedPaceProgress * 0.008).toFixed(1)}s...`}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-cobalt to-emerald-500 rounded-full transition-all duration-150"
                  style={{ width: `${speedPaceProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slateMuted mt-1">
                <span>Google PageSpeed: 99/100</span>
                <span className="text-emerald-600 font-medium">0% Visitor Bounce</span>
              </div>
            </div>

            {/* Race Item 2: Traditional Old Site */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <span className="text-rose-500 font-bold">⏳</span>
                  <span>Traditional Agency / WordPress Site</span>
                </span>
                <span className="text-rose-600 font-heading font-semibold">
                  {speedOldProgress >= 100 ? '5.4s — Customer Already Left ✕' : `${(speedOldProgress * 0.054).toFixed(1)}s Loading...`}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative">
                <div
                  className="h-full bg-rose-400 rounded-full transition-all duration-200"
                  style={{ width: `${speedOldProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slateMuted mt-1">
                <span>Google PageSpeed: 38/100</span>
                <span className="text-rose-600 font-medium">53% Drop-off Rate</span>
              </div>
            </div>
          </div>

          {/* Cohesive Side-by-Side Cards (Light Theme Palette) */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* The Old Way */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-rose-200 shadow-card-soft text-slateBody">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-xs font-heading font-semibold mb-4">
                <span>⚠️</span>
                <span>Traditional Old Sites</span>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>4–6s load time on mobile data</strong> (visitors bounce before seeing your products).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>Expensive yearly hosting charges</strong> (৳5,000–৳10,000 every single year).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Cluttered layouts with no clear 1-tap WhatsApp ordering.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Takes 3 to 4 painful weeks with constant back-and-forth delays.</span>
                </li>
              </ul>
            </div>

            {/* The Pace Sites Way */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-cobalt shadow-card-cobalt relative">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-cobalt text-xs font-heading font-semibold mb-4">
                <span>⚡</span>
                <span>Pace Sites — High-Speed Engine</span>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slateBody">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✔</span>
                  <span><strong>Sub-second load time</strong> (optimized for Grameenphone, Robi, and Banglalink 4G).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✔</span>
                  <span><strong>৳0 mandatory hosting fees</strong> (free lifetime edge cloud deployment).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Pinned 1-tap WhatsApp & direct dial buttons for frictionless customer calls.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✔</span>
                  <span><strong>Live in 48 to 72 hours</strong> so you can start closing deals this week.</span>
                </li>
              </ul>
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

      {/* 5. PRICING PACKAGES WITH KINETIC SLIDING CAROUSEL & MOTION GRAPHICS INCLUDED */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-line bg-surface/40 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs inline-flex items-center gap-1.5">
              <span>🎬</span>
              <span>Motion Graphics Included in All Plans</span>
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              One-Time Packages • Zero Hidden Fees
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Swipe or toggle between plans with kinetic sliding motion.
            </p>

            {/* Mobile Plan Interactive Sliding Segment Tabs */}
            <div className="lg:hidden mt-6 flex justify-center">
              <div className="inline-flex p-1 rounded-xl bg-slate-200/90 max-w-sm w-full shadow-inner relative">
                {plans.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActivePlanIndex(idx)}
                    className={`flex-1 py-2 px-2 rounded-lg text-xs font-heading font-semibold transition-all duration-300 relative z-10 ${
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
                className="p-1.5 rounded-lg bg-white border border-line disabled:opacity-40 hover:text-cobalt transition-colors"
                aria-label="Previous Plan"
              >
                ← Prev Plan
              </button>
              <span className="text-[11px] font-medium">Swipe cards to slide</span>
              <button
                onClick={() => setActivePlanIndex((prev) => Math.min(plans.length - 1, prev + 1))}
                disabled={activePlanIndex === plans.length - 1}
                className="p-1.5 rounded-lg bg-white border border-line disabled:opacity-40 hover:text-cobalt transition-colors"
                aria-label="Next Plan"
              >
                Next Plan →
              </button>
            </div>
          </div>

          {/* KINETIC SLIDING CAROUSEL (Animated Horizontal Transform on Mobile, 3-Col on Desktop) */}
          <div className="max-w-6xl mx-auto overflow-hidden">
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="flex lg:grid lg:grid-cols-3 gap-0 lg:gap-8 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${activePlanIndex * 100}%)`,
              }}
            >
              {plans.map((plan, idx) => {
                const isSelected = activePlanIndex === idx;
                return (
                  <div
                    key={plan.id}
                    className="w-full shrink-0 px-2 sm:px-4 lg:w-auto lg:px-0 lg:shrink"
                  >
                    <div
                      className={`h-full rounded-2xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                        plan.highlight
                          ? 'border-2 border-cobalt shadow-card-cobalt lg:-translate-y-2'
                          : 'border border-line shadow-card-soft hover:border-slate-300 hover:shadow-md'
                      } ${
                        isSelected ? 'ring-2 ring-cobalt/30 scale-[1.01] lg:scale-100' : 'opacity-90 lg:opacity-100'
                      }`}
                    >
                      {/* Top Badge */}
                      {plan.highlight && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                          <span className="font-heading text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-cobalt text-white shadow-xs animate-pulse-subtle">
                            {plan.badge}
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
                          <span>🎬</span>
                          <span>{plan.motionHighlight}</span>
                        </div>

                        {/* Confident, Transparent Pricing */}
                        <div className="mt-5 mb-6 pb-6 border-b border-line">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-heading font-extrabold text-4xl text-ink tracking-tight">{plan.price}</span>
                            <span className="text-xs text-slateMuted font-medium">{plan.period}</span>
                          </div>
                          <p className="text-[11px] text-cobalt mt-1.5 font-semibold">{plan.delivery}</p>
                          <div className="mt-3 space-y-1 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                            <p className="flex items-center gap-1.5">
                              <span className="text-cobalt font-bold">🌐</span>
                              <span>{plan.domainNote}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <span className="text-emerald-600 font-bold">⚡</span>
                              <span>{plan.hostingNote}</span>
                            </p>
                          </div>
                        </div>

                        {/* Feature Checklist with Motion Bullet Included */}
                        <ul className="space-y-3 text-xs sm:text-sm text-slateBody mb-8">
                          {plan.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5">
                              <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✓</span>
                              <span className={`leading-snug ${fIdx === 1 ? 'font-semibold text-ink' : ''}`}>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => handleOpenModal(`${plan.name} (${plan.price})`)}
                        className={`w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer active:scale-[0.98] ${
                          plan.highlight
                            ? 'bg-cobalt hover:bg-blue-700 text-white shadow-sm'
                            : plan.id === 'starter'
                            ? 'bg-amberCta hover:bg-amberHover text-ink shadow-xs'
                            : 'bg-surface hover:bg-slate-100 border border-slate-300 text-ink'
                        }`}
                      >
                        {plan.btnText}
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
                  className={`h-2 rounded-full transition-all duration-300 ${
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
                  <span className="text-cobalt text-lg transition-transform duration-200">{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && (
                  <p className="mt-3 text-xs sm:text-sm text-slateBody leading-relaxed border-t border-line pt-3">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONVERSION BANNER (SINGLE ACCENT, NO DUPLICATE LOGO) */}
      <section className="py-14 sm:py-20 bg-ink text-white text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-heading font-semibold uppercase tracking-wider mb-5">
            <span>⚡ Rapid 48-Hour Delivery</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl">Ready to upgrade your business with a blazing-fast website?</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">Get your site live in 48 hours starting at just ৳2,999.</p>
          <button
            onClick={() => handleOpenModal('Footer Final Call-to-Action')}
            className="mt-6 px-8 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm cursor-pointer hover:shadow-lg active:scale-[0.99]"
          >
            Chat with Us on WhatsApp →
          </button>
        </div>
      </section>

      {/* 8. AUTHENTIC BANGLADESHI AGENCY FOOTER */}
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
                <li><a href="#features" className="hover:text-cobalt transition-colors">Speed Engine</a></li>
                <li><a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a></li>
                <li><a href="#pricing" className="hover:text-cobalt transition-colors">Pricing Packages</a></li>
                <li><a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Col 3: Local Contact & Hours */}
            <div>
              <p className="font-heading font-bold text-sm text-ink mb-3">Contact & Support</p>
              <ul className="space-y-2 text-xs text-slateBody">
                <li className="flex items-center gap-1.5">
                  <span>📍</span>
                  <span>Dhaka, Bangladesh</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span>💬</span>
                  <a href="https://wa.me/8801700000000" className="hover:text-cobalt font-medium">+880 1700-000000</a>
                </li>
                <li className="flex items-center gap-1.5">
                  <span>✉️</span>
                  <a href="mailto:hello@pacesites.com" className="hover:text-cobalt">hello@pacesites.com</a>
                </li>
                <li className="flex items-center gap-1.5 text-slateMuted">
                  <span>🕒</span>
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

      {/* 9. WHATSAPP INQUIRY MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-line animate-scaleUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-lg text-ink">Start Your Website</h3>
              <button onClick={() => setModalOpen(false)} className="text-slateMuted hover:text-ink text-xl">✕</button>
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
              className="mt-6 w-full py-3 rounded-xl bg-whatsapp hover:bg-whatsappBright text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm block text-center cursor-pointer"
            >
              Continue to WhatsApp Chat →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
