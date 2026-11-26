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

  const pricingCarouselRef = useRef(null);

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
      highlight: false,
      btnText: 'Choose Starter (৳2,999)',
      features: [
        '1 High-Converting, Mobile-First Landing Page',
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
      highlight: true,
      btnText: 'Choose Business Growth (৳6,999)',
      features: [
        'Up to 5 Custom Pages (Home, About, Services, Contact, etc.)',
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
      highlight: false,
      btnText: 'Choose Market Leader (৳14,999)',
      features: [
        'Up to 10 Custom Pages or Full Product Catalog',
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

  const handleOpenModal = (planName) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  const generateWhatsAppLink = () => {
    const finalCategory = serviceType === 'Others' ? (customCategory.trim() || 'Custom Business') : serviceType;
    const text = `Hi Pace Sites! I am interested in the ${selectedPlan} for my business "${bizName.trim() || 'My Business'}" (${finalCategory}). Please share details!`;
    return `https://wa.me/8801700000000?text=${encodeURIComponent(text)}`;
  };

  const scrollToPlan = (index) => {
    setActivePlanIndex(index);
    if (pricingCarouselRef.current) {
      const cards = pricingCarouselRef.current.children;
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  const handleCarouselScroll = () => {
    if (!pricingCarouselRef.current) return;
    const scrollLeft = pricingCarouselRef.current.scrollLeft;
    const cardWidth = pricingCarouselRef.current.offsetWidth * 0.82;
    const index = Math.round(scrollLeft / cardWidth);
    if (index >= 0 && index < plans.length && index !== activePlanIndex) {
      setActivePlanIndex(index);
    }
  };

  return (
    <div className="min-h-screen bg-white text-ink selection:bg-cobalt/10 selection:text-cobalt">
      {/* 1. SEAMLESS STICKY HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line shadow-xs">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo with clean transparent vector */}
          <a href="#" className="flex items-center group py-1">
            <img src="/logo-full.svg" alt="Pace Sites" className="h-7 sm:h-9 w-auto object-contain" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slateBody">
            <a href="#features" className="hover:text-cobalt transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-cobalt transition-colors flex items-center gap-1.5">
              <span>Pricing</span>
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
              className="h-[34px] sm:h-[38px] px-3 sm:px-4 rounded-full bg-whatsapp hover:bg-green-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-[0.98] cursor-pointer whitespace-nowrap"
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
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">Features</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">How It Works</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt flex items-center justify-between">
              <span>Pricing</span>
              <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-cobalt">Starts ৳2,999</span>
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">FAQ</a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (TIGHT, HIGH-CONVERTING, ZERO BLOAT) */}
      <section className="relative pt-10 pb-14 sm:pt-20 sm:pb-20 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Animated Gentle Floating Badge */}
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
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm sm:text-base transition-colors"
            >
              Compare Packages ↓
            </a>
          </div>

          {/* Metrics Trust Bar (Hollow Geometric Zeros) */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-cobalt/40 transition-colors">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-cobalt block tracking-tight">0.8s</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Load Speed on 4G</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-emerald-500/40 transition-colors">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-600 block tracking-tight">100%</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Mobile Optimized</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-ink/40 transition-colors">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-ink block tracking-tight">৳0</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Annual Server Bills</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left hover:border-cyanAccent/40 transition-colors">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-cyanAccent block tracking-tight">48h</span>
              <span className="text-xs text-slateMuted mt-0.5 block font-medium">Delivery Turnaround</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY MOST LOCAL SITES FAIL (HIGH-SPEED ENGINE) */}
      <section id="features" className="py-16 sm:py-20 border-t border-line bg-surface/50 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">The Pace Advantage</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Why Most Local Sites Fail</h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Slow websites bleed mobile visitors before they ever see your service catalog or phone number.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* The Old Way */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-red-200 shadow-card-soft">
              <div className="inline-block px-3 py-1 rounded-md bg-red-50 text-red-700 text-xs font-semibold mb-4">
                Traditional Old Sites
              </div>
              <ul className="space-y-3.5 text-sm text-slateBody">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>4–6s load time on mobile data</strong> (visitors bounce and waste your Facebook ad budget).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>Expensive yearly hosting charges</strong> (৳5,000–৳10,000 every single year).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Cluttered layouts with no clear 1-tap WhatsApp or calling buttons.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Takes 3 to 4 painful weeks with constant back-and-forth delays.</span>
                </li>
              </ul>
            </div>

            {/* The Pace Sites Way */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-cobalt shadow-card-cobalt relative">
              <div className="inline-block px-3 py-1 rounded-md bg-blue-50 text-cobalt text-xs font-semibold mb-4">
                Pace Sites — High-Speed Engine
              </div>
              <ul className="space-y-3.5 text-sm text-slateBody">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✔</span>
                  <span><strong>Sub-second load time</strong> (optimized for Grameenphone, Robi, and Banglalink mobile 4G).</span>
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
            <div className="p-6 rounded-2xl bg-surface border border-line hover:border-cobalt/40 transition-all shadow-xs relative group">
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
            <div className="p-6 rounded-2xl bg-surface border border-line hover:border-cobalt/40 transition-all shadow-xs relative group">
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
            <div className="p-6 rounded-2xl bg-surface border border-line hover:border-cobalt/40 transition-all shadow-xs relative group">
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

      {/* 5. PRICING SECTION WITH INTERACTIVE MOBILE SWIPER */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-line bg-surface/40 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-heading font-bold uppercase tracking-wider border border-slate-200">
              Clear & Transparent Pricing
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              One-Time Packages • Zero Hidden Fees
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Fixed one-time investment with ৳0 mandatory hosting bills forever.
            </p>

            {/* Mobile Plan Quick Switcher Tabs */}
            <div className="lg:hidden mt-6 flex justify-center">
              <div className="inline-flex p-1 rounded-xl bg-slate-200/80 max-w-sm w-full">
                {plans.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => scrollToPlan(idx)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-heading font-semibold transition-all ${
                      activePlanIndex === idx
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-slate-600 hover:text-ink'
                    }`}
                  >
                    {p.name.split(' ')[0]} <span className="text-cobalt">({p.price})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Swipe Hint */}
            <p className="lg:hidden text-[11px] text-slateMuted mt-2 flex items-center justify-center gap-1">
              <span>←</span>
              <span>Swipe horizontally to compare plans</span>
              <span>→</span>
            </p>
          </div>

          {/* Pricing Cards Container: Swipeable Carousel on Mobile, 3-Col Grid on Desktop */}
          <div
            ref={pricingCarouselRef}
            onScroll={handleCarouselScroll}
            className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 sm:px-6 lg:px-0 -mx-4 sm:-mx-6 lg:mx-auto pb-4 pt-2 items-stretch max-w-6xl"
          >
            {plans.map((plan, idx) => (
              <div
                key={plan.id}
                className={`snap-center shrink-0 w-[84vw] sm:w-[350px] lg:w-auto rounded-2xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.highlight
                    ? 'border-2 border-cobalt shadow-card-cobalt lg:-translate-y-2'
                    : 'border border-line shadow-card-soft hover:border-slate-300 hover:shadow-md'
                }`}
              >
                {/* Top Badge */}
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cobalt text-white shadow-xs">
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

                  {/* Confident, Transparent Pricing (No Gimmick Strikethrough) */}
                  <div className="mt-6 mb-6 pb-6 border-b border-line">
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

                  {/* Feature Checklist with Aligned Top Markers */}
                  <ul className="space-y-3 text-xs sm:text-sm text-slateBody mb-8">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✓</span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleOpenModal(`${plan.name} (${plan.price})`)}
                  className={`w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer ${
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
            ))}
          </div>

          {/* Mobile Carousel Swipe Pagination Dots */}
          <div className="lg:hidden flex items-center justify-center gap-2 mt-4">
            {plans.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => scrollToPlan(dotIdx)}
                className={`h-2 rounded-full transition-all ${
                  activePlanIndex === dotIdx ? 'w-6 bg-cobalt' : 'w-2 bg-slate-300'
                }`}
                aria-label={`Go to plan ${dotIdx + 1}`}
              />
            ))}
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
              <div key={idx} className="rounded-xl border border-line bg-surface/50 p-4 sm:p-5 shadow-xs">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-heading font-semibold text-sm sm:text-base text-ink cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-cobalt text-lg">{openFaq === idx ? '−' : '+'}</span>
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
      <section className="py-14 sm:py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-heading font-semibold uppercase tracking-wider mb-5">
            <span>⚡ Rapid 48-Hour Delivery</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl">Ready to upgrade your business with a blazing-fast website?</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">Get your site live in 48 hours starting at just ৳2,999.</p>
          <button
            onClick={() => handleOpenModal('Footer Final Call-to-Action')}
            className="mt-6 px-8 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm cursor-pointer"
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
                Pace Sites is a specialized web design agency engineered for Bangladeshi businesses, trades, clinics, and entrepreneurs. Sub-second speed, ৳0 hosting bills, and 48-hour delivery.
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div>
              <p className="font-heading font-bold text-sm text-ink mb-3">Navigation</p>
              <ul className="space-y-2 text-xs">
                <li><a href="#features" className="hover:text-cobalt transition-colors">Features</a></li>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-line">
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
