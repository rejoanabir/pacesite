'use client';

import { useState } from 'react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Starter Launchpad (৳2,999)');
  const [bizName, setBizName] = useState('');
  const [serviceType, setServiceType] = useState('Local Service / Trades');
  const [customCategory, setCustomCategory] = useState('');

  const faqs = [
    {
      q: 'Why is the starter package only ৳2,999?',
      a: 'We use modern, high-speed code architectures (Next.js) that eliminate bloated agency overhead, allowing us to pass a 50% first-time launch subsidy directly to Bangladeshi business owners.',
    },
    {
      q: 'Do I need to buy my own domain?',
      a: 'For Starter and Business Growth, you can bring your existing domain or we can register one for you at actual cost (~৳1,400). For Market Leader, a .com domain is included for free in your first year!',
    },
    {
      q: 'Are there any hidden monthly or yearly server bills?',
      a: 'No. We deploy your website on global cloud infrastructure (Vercel/Cloudflare) with ৳0 mandatory monthly or yearly hosting bills.',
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
            <a href="#pricing" className="hover:text-cobalt transition-colors flex items-center gap-1.5">
              <span>Pricing</span>
              <span className="font-heading text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                50% OFF
              </span>
            </a>
            <a href="#work" className="hover:text-cobalt transition-colors">Work</a>
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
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
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt flex items-center justify-between">
              <span>Pricing</span>
              <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">50% OFF</span>
            </a>
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">Selected Work</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">How It Works</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slateBody hover:text-cobalt">FAQ</a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-10 pb-16 sm:pt-20 sm:pb-24 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Subtle Top Badge (Single Line Fit on Mobile) */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-6 shadow-2xs whitespace-nowrap">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-heading font-semibold text-ink">48-Hour Delivery</span>
            <span className="text-slate-300">•</span>
            <span className="text-cobalt font-semibold">Websites from ৳2,999</span>
          </div>

          {/* Elevated Professional Headline */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-ink tracking-tight max-w-4xl mx-auto leading-[1.14]">
            High-Converting Websites, Built in <span className="text-cobalt">48 Hours</span>.
          </h1>

          {/* Crisp Value Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slateBody max-w-2xl mx-auto leading-relaxed">
            We engineer custom, mobile-first websites for growing businesses in Bangladesh. Guaranteed sub-second load times, ৳0 mandatory hosting fees, and instant 1-tap WhatsApp lead capture.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => handleOpenModal('Starter Launchpad (৳2,999)')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm active:scale-[0.99] cursor-pointer"
            >
              Get Started for ৳2,999 →
            </button>
            <a
              href="#work"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm sm:text-base transition-colors"
            >
              View Live Demos
            </a>
          </div>

          {/* Trust Reassurance Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slateMuted">
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              <span>Sub-Second Google PageSpeed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              <span>No Monthly Hosting Fees</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              <span>1-Tap WhatsApp Inquiries</span>
            </div>
          </div>

          {/* Metrics Trust Bar (Clean Geometric Numbers - Hollow Zeros) */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-cobalt block tracking-tight">0.8s</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Load Speed</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-600 block tracking-tight">100%</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Mobile Optimized</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-ink block tracking-tight">৳0</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Annual Server Bills</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl text-cyanAccent block tracking-tight">48h</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Delivery Turnaround</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY MOST LOCAL SITES FAIL (COMPARISON) */}
      <section id="features" className="py-16 sm:py-20 border-t border-line bg-surface/50 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">The Pace Difference</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Why Most Local Sites Fail</h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Slow, outdated websites lose mobile visitors before they ever see your services or phone number.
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
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>4–6s load time</strong> on mobile data (customers leave immediately).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Expensive yearly hosting fees</strong> (৳5,000–৳10,000/year).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Cluttered layouts with no clear call-to-action.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Takes 3–4 weeks to build.</span>
                </li>
              </ul>
            </div>

            {/* The Pace Sites Way */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-cobalt shadow-card-cobalt relative">
              <div className="inline-block px-3 py-1 rounded-md bg-blue-50 text-cobalt text-xs font-semibold mb-4">
                Pace Sites — Next.js Architecture
              </div>
              <ul className="space-y-3.5 text-sm text-slateBody">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold">✔</span>
                  <span><strong>Sub-second load time</strong> (Google PageSpeed 95+).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold">✔</span>
                  <span><strong>৳0 mandatory hosting fees</strong> (free lifetime cloud deployment).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold">✔</span>
                  <span>Pinned WhatsApp & direct phone call buttons for mobile visitors.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold">✔</span>
                  <span><strong>Live in 48–72 hours</strong> so you can start closing deals.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC STRIKETHROUGH PRICING */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-line scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-heading font-bold uppercase tracking-wider">
              Transparent Pricing • No Hidden Bills
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
              Invest in Growth, Not Bloated Overhead
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Straightforward one-time packages with initial launch discounts for Bangladeshi businesses.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {/* TIER 1: Starter Launchpad */}
            <div className="rounded-2xl border border-line bg-white p-7 sm:p-8 flex flex-col justify-between shadow-card-soft hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-xl text-ink">Starter Launchpad</h3>
                  <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-slateMuted">Fast Launch</span>
                </div>
                <p className="mt-2 text-xs text-slateBody">Perfect for solo trades, doctors, and single-service businesses.</p>

                <div className="mt-6 mb-6 pb-6 border-b border-line">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400 line-through font-heading font-semibold">৳6,000</span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-heading text-xs font-bold">50% OFF</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-heading font-extrabold text-4xl text-ink tracking-tight">৳2,999</span>
                    <span className="text-xs text-slateMuted">/ one-time</span>
                  </div>
                  <p className="text-[11px] text-emerald-700 mt-1 font-medium">⚡ 48-Hour Rapid Delivery</p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slateBody mb-8">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>1 High-Converting Landing Page</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>1-Click WhatsApp & Direct Call Buttons</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Sub-second speed on global edge (Vercel)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>৳0 mandatory hosting fees forever</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Ready in 48 Hours</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleOpenModal('Starter Launchpad (৳2,999)')}
                className="w-full py-3 px-4 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 font-semibold text-xs sm:text-sm text-ink transition-all cursor-pointer"
              >
                Choose Starter
              </button>
            </div>

            {/* TIER 2: Business Growth (Featured) */}
            <div className="rounded-2xl border-2 border-cobalt bg-white p-7 sm:p-8 flex flex-col justify-between shadow-card-cobalt relative lg:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="font-heading text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cobalt text-white shadow-sm">
                  ★ Most Popular
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-xl text-ink">Business Growth</h3>
                  <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-cobalt">Multi-Page</span>
                </div>
                <p className="mt-2 text-xs text-slateBody">For established businesses, clinics, and service companies.</p>

                <div className="mt-6 mb-6 pb-6 border-b border-line">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400 line-through font-heading font-semibold">৳12,000</span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-heading text-xs font-bold">42% OFF</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-heading font-extrabold text-4xl text-ink tracking-tight">৳6,999</span>
                    <span className="text-xs text-slateMuted">/ one-time</span>
                  </div>
                  <p className="text-[11px] text-cobalt mt-1 font-medium">⚡ Ready in 3 to 5 Days</p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slateBody mb-8">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Up to 5 Custom Pages</strong> (Home, About, Services, Contact, etc.)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Google Maps Integration & Local SEO</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Lead Inquiry Form with email notifications</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Sub-second load time & ৳0 hosting fees</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>1 Month Free Post-Launch Content Updates</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleOpenModal('Business Growth (৳6,999)')}
                className="w-full py-3.5 px-4 rounded-xl bg-cobalt hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
              >
                Choose Business Growth
              </button>
            </div>

            {/* TIER 3: Market Leader */}
            <div className="rounded-2xl border border-line bg-white p-7 sm:p-8 flex flex-col justify-between shadow-card-soft hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-xl text-ink">Market Leader</h3>
                  <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-slateMuted">Full Authority</span>
                </div>
                <p className="mt-2 text-xs text-slateBody">For high-end clinics, corporate firms, or product catalogs.</p>

                <div className="mt-6 mb-6 pb-6 border-b border-line">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400 line-through font-heading font-semibold">৳25,000</span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-heading text-xs font-bold">40% OFF</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-heading font-extrabold text-4xl text-ink tracking-tight">৳14,999</span>
                    <span className="text-xs text-slateMuted">/ one-time</span>
                  </div>
                  <p className="text-[11px] text-amber-700 mt-1 font-medium">⚡ Priority Delivery & VIP Tuning</p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slateBody mb-8">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Up to 10 Pages or Full Product Catalog</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>FREE .com Domain Included</strong> (1st Year)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Priority Speed Tuning (Google PageSpeed 98+)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Advanced WhatsApp Catalog routing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>3 Months Free Content Updates</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleOpenModal('Market Leader (৳14,999)')}
                className="w-full py-3 px-4 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 font-semibold text-xs sm:text-sm text-ink transition-all cursor-pointer"
              >
                Choose Market Leader
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK SHOWCASE */}
      <section id="work" className="py-16 sm:py-24 border-t border-line bg-surface/30 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">Selected Work</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Websites Built for Real Businesses</h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Engineered for sub-second load times and direct WhatsApp inquiries.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Concept 1 */}
            <div className="rounded-xl border border-line bg-white p-5 shadow-card-soft">
              <div className="h-40 rounded-lg bg-blue-50 border border-blue-100 p-4 flex flex-col justify-between mb-4">
                <span className="text-[11px] font-sans font-medium text-slateMuted block">dhanmondidental.com</span>
                <div>
                  <span className="text-xs font-semibold text-ink block">Dhanmondi Dental Studio</span>
                  <span className="text-[11px] text-cobalt block mt-1">Chamber: 4:00 PM – 9:30 PM</span>
                </div>
              </div>
              <h3 className="font-heading font-bold text-base text-ink">Medical & Clinic</h3>
              <p className="text-xs text-slateBody mt-1">0.6s load time with 1-tap WhatsApp serial booking.</p>
            </div>

            {/* Concept 2 */}
            <div className="rounded-xl border border-line bg-white p-5 shadow-card-soft">
              <div className="h-40 rounded-lg bg-amber-50 border border-amber-100 p-4 flex flex-col justify-between mb-4">
                <span className="text-[11px] font-sans font-medium text-slateMuted block">coolfixdhaka.com</span>
                <div>
                  <span className="text-xs font-semibold text-ink block">CoolFix Dhaka AC Repair</span>
                  <span className="text-[11px] text-amber-700 block mt-1">⚡ 60-Min Emergency Service</span>
                </div>
              </div>
              <h3 className="font-heading font-bold text-base text-ink">Home Services & Trades</h3>
              <p className="text-xs text-slateBody mt-1">0.7s load time with pinned click-to-call emergency banner.</p>
            </div>

            {/* Concept 3 */}
            <div className="rounded-xl border border-line bg-white p-5 shadow-card-soft">
              <div className="h-40 rounded-lg bg-slate-100 border border-slate-200 p-4 flex flex-col justify-between mb-4">
                <span className="text-[11px] font-sans font-medium text-slateMuted block">nooraattire.com.bd</span>
                <div>
                  <span className="text-xs font-semibold text-ink block">Noora Attire BD</span>
                  <span className="text-[11px] text-cobalt block mt-1">Cash on Delivery Available</span>
                </div>
              </div>
              <h3 className="font-heading font-bold text-base text-ink">F-Commerce & Fashion</h3>
              <p className="text-xs text-slateBody mt-1">0.8s load time with 1-tap WhatsApp order routing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-24 border-t border-line bg-surface/50 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">FAQ</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-line bg-white p-4 sm:p-5 shadow-xs">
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

      {/* 7. CONVERSION BANNER (NO DUPLICATE LOGO) */}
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

      {/* 8. FOOTER (SINGLE CLEAN OFFICIAL LOGO) */}
      <footer className="py-8 border-t border-line bg-white text-center text-xs text-slateMuted">
        <div className="max-w-container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src="/logo-full.svg" alt="Pace Sites" className="h-7 sm:h-8 w-auto object-contain" />
          <p>© 2026 Pace Sites. All rights reserved.</p>
          <div className="flex gap-4 text-slateBody">
            <a href="mailto:hello@pacesites.com" className="hover:text-cobalt">Email</a>
            <a href="https://wa.me/8801700000000" className="hover:text-cobalt">WhatsApp</a>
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
              className="mt-6 w-full py-3 rounded-xl bg-whatsapp hover:bg-whatsappBright text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm block text-center"
            >
              Continue to WhatsApp Chat →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
