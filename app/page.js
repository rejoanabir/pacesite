'use client';

import { useState } from 'react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Starter Launchpad (৳2,999)');
  const [bizName, setBizName] = useState('');
  const [serviceType, setServiceType] = useState('Local Business');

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
    const text = `Hi Pace Sites! I am interested in the ${selectedPlan} for my business "${bizName || 'My Business'}" (${serviceType}). Please share details!`;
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
              <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                50% OFF
              </span>
            </a>
            <a href="#work" className="hover:text-cobalt transition-colors">Work</a>
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
            <a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a>
          </nav>

          {/* Header Action Buttons (Responsive on Mobile) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => handleOpenModal('Header WhatsApp Inquiry')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-whatsapp hover:bg-whatsappBright text-white text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer whitespace-nowrap"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.073-2.115-.515-1.745-.722-2.884-2.483-2.973-2.602-.087-.118-.71-.947-.71-1.805 0-.858.449-1.281.609-1.455.16-.174.348-.218.464-.218.116 0 .232.001.334.006.107.006.251-.041.391.296.145.348.494 1.205.538 1.293.044.088.073.19.015.305-.059.117-.088.19-.175.292-.087.102-.183.228-.261.306-.087.087-.179.182-.077.357.102.174.453.748.973 1.211.671.597 1.238.783 1.413.87.175.088.277.073.38-.044.102-.116.436-.508.552-.682.116-.174.233-.146.393-.087.16.058 1.018.48 1.193.567.175.087.291.131.334.204.043.072.043.421-.101.826z"/>
              </svg>
              <span className="hidden sm:inline">Chat on WhatsApp</span>
              <span className="sm:hidden font-medium">WhatsApp</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slateBody hover:bg-surface border border-line flex items-center justify-center min-w-[38px] min-h-[38px]"
              aria-label="Toggle Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">50% OFF</span>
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-line text-xs font-semibold text-cobalt mb-6 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>⚡ Ultra-Fast Websites from ৳2,999 • Live in 48 Hours</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-ink tracking-tight max-w-4xl mx-auto leading-[1.15]">
            Modern, Blazing-Fast Websites That Turn Clicks Into Customers.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slateBody max-w-2xl mx-auto leading-relaxed">
            We build custom, mobile-first websites for businesses in Bangladesh that load in under 1 second and turn Facebook & Google visitors into direct phone calls and WhatsApp messages.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => handleOpenModal('Starter Launchpad (৳2,999)')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm sm:text-base transition-all shadow-sm active:scale-[0.99] cursor-pointer"
            >
              Start for ৳2,999 →
            </button>
            <a
              href="#work"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm sm:text-base transition-colors"
            >
              View Live Demos
            </a>
          </div>

          {/* Metrics Trust Bar */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-mono font-bold text-2xl text-cobalt block">0.8s</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Load Speed</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-mono font-bold text-2xl text-emerald-600 block">100%</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Mobile Optimized</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-mono font-bold text-2xl text-ink block">৳0</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Annual Hosting Fees</span>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-line text-left">
              <span className="font-mono font-bold text-2xl text-cyanAccent block">48h</span>
              <span className="text-xs text-slateMuted mt-0.5 block">Delivery Turnaround</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY MOST LOCAL SITES FAIL (COMPARISON) */}
      <section id="features" className="py-16 sm:py-20 border-t border-line bg-surface/50 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt mb-2">The Pace Difference</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Why Most Local Sites Fail</h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Slow, outdated websites lose mobile visitors before they ever see your services or phone number.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-rose-200 shadow-sm">
              <h3 className="font-heading font-bold text-lg text-rose-900 flex items-center gap-2">
                <span>Traditional Old Sites</span>
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slateBody">
                <li className="flex items-start gap-2.5 text-rose-700">✕ 4–6s load time on mobile data (customers leave immediately).</li>
                <li className="flex items-start gap-2.5 text-rose-700">✕ Expensive yearly hosting fees (৳5,000–৳10,000/year).</li>
                <li className="flex items-start gap-2.5 text-rose-700">✕ Cluttered layouts with no clear call-to-action.</li>
                <li className="flex items-start gap-2.5 text-rose-700">✕ Takes 3–4 weeks to build.</li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-cobalt shadow-card-cobalt">
              <h3 className="font-heading font-bold text-lg text-cobalt flex items-center gap-2">
                <span>Pace Sites — Next.js Architecture</span>
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ink">
                <li className="flex items-start gap-2.5 text-emerald-700">✔ Sub-second load time (Google PageSpeed 95+).</li>
                <li className="flex items-start gap-2.5 text-emerald-700">✔ ৳0 mandatory hosting fees (free lifetime cloud deployment).</li>
                <li className="flex items-start gap-2.5 text-emerald-700">✔ Pinned WhatsApp & direct phone call buttons for mobile visitors.</li>
                <li className="flex items-start gap-2.5 text-emerald-700">✔ Live in 48–72 hours starting at just ৳2,999.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRICING SECTION (EXACT REQUESTED STRIKETHROUGH PRICING) */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-line bg-surface/60 scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Introductory Offer: 50% First-Time Client Subsidy (3 Slots Left This Week)
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Simple One-Time Packages in BDT</h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Special introductory rates for your first website with Pace Sites. No monthly retainers or hidden server bills.
            </p>
          </div>

          {/* 3-Column Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* TIER 1: STARTER LAUNCHPAD */}
            <div className="rounded-2xl bg-white border border-line hover:shadow-card-soft transition-all p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="h-7 mb-3 flex items-center">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slateMuted">Fast Launch</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-ink">Starter Launchpad</h3>

                <div className="mt-3 flex items-center gap-2.5">
                  <span className="text-sm text-slate-400 line-through font-mono">৳6,000</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono text-xs font-bold">50% OFF</span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono font-bold text-4xl text-ink">৳2,999</span>
                  <span className="text-xs text-slateMuted font-medium">One-Time Promo</span>
                </div>

                <div className="my-6 border-t border-line"></div>

                <ul className="space-y-3.5 text-sm text-slateBody">
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>1 High-Converting Landing Page</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>1-Click WhatsApp & Call Buttons</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Sub-second speed (Vercel)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Ready in 48 Hours</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleOpenModal('Starter Launchpad (৳2,999)')}
                className="mt-8 w-full min-h-[48px] px-5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm transition-colors cursor-pointer"
              >
                Order Starter for ৳2,999
              </button>
            </div>

            {/* TIER 2: BUSINESS GROWTH (MOST POPULAR) */}
            <div className="relative rounded-2xl bg-white border-2 border-cobalt shadow-card-cobalt p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cobalt text-white">
                    Most Popular
                  </span>
                  <span className="text-[11px] font-medium text-slateMuted">Best Value</span>
                </div>

                <h3 className="font-heading font-bold text-xl text-ink">Business Growth</h3>

                <div className="mt-3 flex items-center gap-2.5">
                  <span className="text-sm text-slate-400 line-through font-mono">৳12,000</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono text-xs font-bold">42% OFF</span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono font-bold text-4xl text-ink">৳6,999</span>
                  <span className="text-xs text-slateMuted font-medium">One-Time Promo</span>
                </div>

                <div className="my-6 border-t border-line"></div>

                <ul className="space-y-3.5 text-sm text-ink">
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Up to 5 Custom Pages</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Google Maps & Search SEO</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Lead Inquiry Form</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Ready in 3 to 5 Days</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleOpenModal('Business Growth (৳6,999)')}
                className="mt-8 w-full min-h-[48px] px-5 rounded-xl bg-amberCta hover:bg-amberHover text-ink font-semibold text-sm transition-all shadow-sm cursor-pointer"
              >
                Choose Business Growth (৳6,999)
              </button>
            </div>

            {/* TIER 3: MARKET LEADER */}
            <div className="rounded-2xl bg-white border border-line hover:shadow-card-soft transition-all p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="h-7 mb-3 flex items-center">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slateMuted">Full Authority</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-ink">Market Leader</h3>

                <div className="mt-3 flex items-center gap-2.5">
                  <span className="text-sm text-slate-400 line-through font-mono">৳25,000</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono text-xs font-bold">40% OFF</span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono font-bold text-4xl text-ink">৳14,999</span>
                  <span className="text-xs text-slateMuted font-medium">One-Time Promo</span>
                </div>

                <div className="my-6 border-t border-line"></div>

                <ul className="space-y-3.5 text-sm text-slateBody">
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Up to 10 Pages or Product Catalog</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span className="font-semibold text-emerald-800">FREE .com Domain Included</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-cobalt font-bold mt-0.5">✔</span>
                    <span>Priority Delivery & Speed Tuning</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleOpenModal('Market Leader (৳14,999)')}
                className="mt-8 w-full min-h-[48px] px-5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm transition-colors cursor-pointer"
              >
                Choose Market Leader (৳14,999)
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs sm:text-sm text-slateMuted max-w-2xl mx-auto leading-relaxed">
            Starter and Business Growth packages are without domain (~৳1,400 at cost if needed). Market Leader includes a free .com domain.
          </p>
        </div>
      </section>

      {/* 5. SELECTED WORK / DEMOS */}
      <section id="work" className="py-16 sm:py-24 border-t border-line bg-white scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt mb-2">Selected Work</p>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Websites Built for Real Bangladeshi Businesses</h2>
            <p className="mt-3 text-sm sm:text-base text-slateBody">
              Engineered for sub-second load times and direct WhatsApp inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-5 hover:shadow-card-soft transition-all">
              <div className="rounded-xl bg-white border border-line p-4 mb-4 shadow-xs">
                <span className="text-[10px] font-mono text-slateMuted block">dhanmondidental.com</span>
                <span className="text-xs font-semibold text-ink block mt-1">Dhanmondi Dental Studio</span>
                <span className="text-[11px] text-emerald-600 block mt-1">Chamber: 4:00 PM – 9:30 PM</span>
              </div>
              <h3 className="font-heading font-bold text-base text-ink">Medical & Clinic</h3>
              <p className="text-xs text-slateBody mt-1">0.6s load time with 1-tap WhatsApp serial booking.</p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5 hover:shadow-card-soft transition-all">
              <div className="rounded-xl bg-white border border-line p-4 mb-4 shadow-xs">
                <span className="text-[10px] font-mono text-slateMuted block">coolfixdhaka.com</span>
                <span className="text-xs font-semibold text-ink block mt-1">CoolFix Dhaka AC Repair</span>
                <span className="text-[11px] text-amber-600 block mt-1">⚡ 60-Min Emergency Service</span>
              </div>
              <h3 className="font-heading font-bold text-base text-ink">Home Services & Trades</h3>
              <p className="text-xs text-slateBody mt-1">0.7s load time with pinned click-to-call emergency banner.</p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5 hover:shadow-card-soft transition-all">
              <div className="rounded-xl bg-white border border-line p-4 mb-4 shadow-xs">
                <span className="text-[10px] font-mono text-slateMuted block">nooraattire.com.bd</span>
                <span className="text-xs font-semibold text-ink block mt-1">Noora Attire BD</span>
                <span className="text-[11px] text-cobalt block mt-1">Cash on Delivery Available</span>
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
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt mb-2">FAQ</p>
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

      {/* 7. CONVERSION BANNER */}
      <section className="py-14 sm:py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <img src="/logo-full-dark.svg" alt="Pace Sites" className="h-7 w-auto mx-auto mb-4 opacity-75 object-contain" />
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

      {/* 8. FOOTER */}
      <footer className="py-8 border-t border-line bg-white text-center text-xs text-slateMuted">
        <div className="max-w-container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src="/logo-full.svg" alt="Pace Sites" className="h-7 sm:h-8 w-auto object-contain opacity-90" />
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
                  className="w-full p-2.5 rounded-lg border border-line focus:outline-cobalt text-xs"
                />
              </div>

              <div>
                <label className="block font-medium text-ink mb-1">Industry / Category</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-line focus:outline-cobalt text-xs"
                >
                  <option value="Local Service / Trades">Local Service / Trades</option>
                  <option value="Medical / Dental / Clinic">Medical / Dental / Clinic</option>
                  <option value="F-Commerce / Clothing / Shop">F-Commerce / Clothing / Shop</option>
                  <option value="Corporate / Consultancy">Corporate / Consultancy</option>
                </select>
              </div>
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
