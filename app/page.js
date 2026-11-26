'use client';

import { useState, useRef, useEffect } from 'react';

// =====================================================================
// GLOBAL CONSTANTS & CONFIGURATION (CENTRALIZED SOURCE OF TRUTH)
// =====================================================================
const WHATSAPP_RAW = '8801870633866';
const PHONE_DISPLAY = '+880 1870-633866';
const PHONE_TEL = '+8801870633866';
const EMAIL_CONTACT = 'hello@pacesites.com';
const OFFICE_ADDRESS = 'House 42, Road 11, Block D, Banani, Dhaka-1213, Bangladesh';

const PLANS_CONFIG = [
  {
    id: 'starter',
    name: 'Starter Launchpad',
    tabLabel: 'Starter',
    badge: 'Fast Launch',
    period: '/ one-time',
    tagline: 'Ideal for solo trades, doctors, clinics, and single-service businesses.',
    delivery: '48-Hour Rapid Delivery',
    deliveryDays: '48 Hours',
    motionHighlight: 'Kinetic 1-Tap WhatsApp Micro-Interactions',
    highlight: false,
    ctaStyle: 'amber',
    prices: {
      BDT: {
        display: '৳2,999',
        raw: 2999,
        btnText: 'Choose Starter (৳2,999)',
        domainNote: 'Connect your domain or we register at cost (~৳1,400/yr)',
        hostingNote: '৳0 mandatory hosting fees forever',
      },
      USD: {
        display: '$29',
        raw: 29,
        btnText: 'Choose Starter ($29)',
        domainNote: 'Connect your domain or we register at cost (~$12/yr)',
        hostingNote: '$0 mandatory hosting fees forever',
      },
    },
    features: [
      '1 High-Converting, Mobile-First Landing Page',
      'Kinetic Micro-Interactions & 1-Tap Animated Buttons',
      '1-Click WhatsApp & Direct Phone Call Routing',
      'Sub-Second Speed on Global Serverless Edge',
      'Google Search & Maps Location Integration',
      'Delivered & Live in 48 Hours',
      '2 Rounds of Iterative Revisions Included',
    ],
  },
  {
    id: 'growth',
    name: 'Business Growth',
    tabLabel: 'Growth',
    badge: 'Most Popular',
    period: '/ one-time',
    tagline: 'For established businesses, clinics, and multi-service companies.',
    delivery: '3 to 5 Business Days Delivery',
    deliveryDays: '3–5 Days',
    motionHighlight: 'Custom Scroll Reveals & Animated Lead Funnels',
    highlight: true,
    ctaStyle: 'cobalt',
    prices: {
      BDT: {
        display: '৳6,999',
        raw: 6999,
        btnText: 'Choose Business Growth (৳6,999)',
        domainNote: 'Connect your domain or we register at cost (~৳1,400/yr)',
        hostingNote: '৳0 mandatory hosting fees forever',
      },
      USD: {
        display: '$69',
        raw: 69,
        btnText: 'Choose Business Growth ($69)',
        domainNote: 'Connect your domain or we register at cost (~$12/yr)',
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
      '2 Rounds of Iterative Revisions Included',
    ],
  },
  {
    id: 'market-leader',
    name: 'Market Leader',
    tabLabel: 'Market Leader',
    badge: 'Full Authority',
    period: '/ one-time',
    tagline: 'For high-end clinics, corporate firms, or product catalogs.',
    delivery: '7 to 10 Business Days Delivery',
    deliveryDays: '7–10 Days',
    motionHighlight: 'Full 3D-Style Kinetic Motion & Catalog Reveals',
    highlight: false,
    ctaStyle: 'slate',
    prices: {
      BDT: {
        display: '৳14,999',
        raw: 14999,
        btnText: 'Choose Market Leader (৳14,999)',
        domainNote: 'FREE .com Domain Included (1st Year, renewal ~$12/yr)',
        hostingNote: '৳0 mandatory hosting fees forever',
      },
      USD: {
        display: '$149',
        raw: 149,
        btnText: 'Choose Market Leader ($149)',
        domainNote: 'FREE .com Domain Included (1st Year, renewal ~$12/yr)',
        hostingNote: '$0 mandatory hosting fees forever',
      },
    },
    features: [
      'Up to 10 Custom Pages or Full Product Catalog',
      'Full Motion Graphics Suite: 3D-Style Kinetic Visuals',
      'Interactive Product Catalog Reveals & Micro-Storytelling',
      'FREE .com Domain Registration Included for 1st Year',
      'Sub-Second Speed Tuning (Google PageSpeed 98+ Target)',
      'Advanced WhatsApp Product Catalog Routing',
      '3 Months Free Content Updates & Priority Support',
      'Full Code & Repository Ownership Transferred',
    ],
  },
];

// =====================================================================
// PURE SVG ICONS (STRICT ZERO EMOJIS POLICY, ACCESSIBLE ARIA-HIDDEN)
// =====================================================================
function IconLightning({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function IconCheck({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconSparkles({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
    </svg>
  );
}

function IconStar({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function IconGlobe({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  );
}

function IconWhatsApp({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.462 3.49 1.339 5.008L2 22l5.107-1.339a9.98 9.98 0 0 0 4.924 1.298h.004c5.524 0 10.019-4.494 10.019-10.019C22.054 6.494 17.556 2 12.031 2zm5.845 14.155c-.245.691-1.434 1.321-1.99 1.404-.507.075-1.164.107-1.88-.121-.434-.138-.99-.322-1.703-.63-2.997-1.294-4.954-4.326-5.104-4.525-.15-.199-1.219-1.622-1.219-3.094 0-1.472.771-2.196 1.045-2.495.274-.299.598-.374.797-.374.199 0 .398.002.573.01.184.009.431-.07.674.514.249.598.847 2.07.922 2.22.075.15.125.324.025.523-.1.199-.15.324-.299.499-.15.174-.315.39-.449.523-.15.149-.306.311-.131.61.174.299.776 1.28 1.666 2.073 1.145 1.021 2.11 1.337 2.409 1.487.299.15.474.125.648-.075.175-.199.748-.872.947-1.171.2-.299.399-.249.673-.15.274.1 1.744.822 2.043.972.299.15.498.224.573.349.075.125.075.723-.17 1.414z" />
    </svg>
  );
}

function IconPhone({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconArrowRight({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconShield({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [currency, setCurrency] = useState('BDT'); // 'BDT' or 'USD'
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Radial spotlight glare tracker on pricing cards
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--glare-x', `${x}px`);
    e.currentTarget.style.setProperty('--glare-y', `${y}px`);
  };

  // Scroll detection for floating morphing header (SiteLift dynamics)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Touch & Drag Swipe tracking for horizontal carousel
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
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY) * 1.2) {
      if (diffX > 0) {
        setActivePlanIndex((prev) => Math.min(PLANS_CONFIG.length - 1, prev + 1));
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
        setActivePlanIndex((prev) => Math.min(PLANS_CONFIG.length - 1, prev + 1));
      } else if (diffX < 0) {
        setActivePlanIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const starterPriceDisplay = PLANS_CONFIG[0].prices[currency].display;
  const growthPriceDisplay = PLANS_CONFIG[1].prices[currency].display;
  const marketLeaderPriceDisplay = PLANS_CONFIG[2].prices[currency].display;
  const zeroHostingDisplay = currency === 'BDT' ? '৳0' : '$0';

  const faqs = [
    {
      q: `Why is the starter package only ${starterPriceDisplay}?`,
      a: 'We use modern serverless edge architectures (Next.js) that eliminate bloated agency overhead, plugin licenses, and heavy server maintenance, allowing us to pass massive speed and cost advantages directly to you.',
    },
    {
      q: 'Do all packages include custom motion graphics?',
      a: 'Yes! Every Pace Sites website includes hand-crafted kinetic micro-interactions, smooth scroll reveals, and high-performance animations engineered directly in lightweight code without slowing down your Google PageSpeed.',
    },
    {
      q: 'How does domain registration work?',
      a: `For Starter (${starterPriceDisplay}) and Business Growth (${growthPriceDisplay}), you can easily link your existing domain or we can register a brand-new .com domain on your behalf at registry cost (~$12–$14 or ~৳1,400/yr). For Market Leader (${marketLeaderPriceDisplay}), your 1st year .com domain registration is completely free. Subsequent yearly domain renewals are at standard registrar cost with zero agency markup.`,
    },
    {
      q: 'Are there any hidden monthly or annual server bills?',
      a: `Zero. Traditional agencies lock clients into $100–$250/year server fees for shared hosting. We deploy your site on global serverless edge cloud networks with ${zeroHostingDisplay} mandatory hosting fees forever.`,
    },
    {
      q: 'How will visitors reach my business through the website?',
      a: 'With one tap, mobile visitors can instantly launch a pre-formatted WhatsApp chat with your team, dial your direct phone number, or submit a quick inquiry form that routes alerts straight to your email.',
    },
    {
      q: 'What is included in free post-launch content updates?',
      a: 'Post-launch updates cover text revisions, image swaps, pricing edits, and business contact updates. It gives you complete peace of mind without worrying about technical maintenance.',
    },
    {
      q: 'Who owns the website code and assets after launch?',
      a: 'You do. Upon project delivery and launch, 100% of the code, domain DNS records, and brand assets belong entirely to you with zero vendor lock-in.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-ink selection:bg-cobalt/10 selection:text-cobalt relative font-sans">
      {/* ================================================================= */}
      {/* 1. SEAMLESS FLOATING MORPHING HEADER (SITELIFT MOTION DYNAMICS)   */}
      {/* ================================================================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          isScrolled
            ? 'pt-3 sm:pt-4 px-3 sm:px-4 pointer-events-none'
            : 'bg-[#FAFAFA]/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ease-out pointer-events-auto ${
            isScrolled
              ? 'w-full max-w-xl md:max-w-2xl lg:max-w-3xl rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-slate-900/10 px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between scale-100'
              : 'max-w-container px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between'
          }`}
        >
          {/* Logo with clean vector link */}
          <a href="#" className="flex items-center group py-1 shrink-0" aria-label="Pace Sites Home">
            <img
              src="/logo-full.svg"
              alt="Pace Sites — Home"
              className={`w-auto object-contain transition-all duration-300 ${
                isScrolled ? 'h-6 sm:h-7' : 'h-7 sm:h-8'
              } group-hover:scale-[1.02]`}
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden ${
              isScrolled ? 'md:flex items-center gap-5 lg:gap-6 text-xs' : 'md:flex items-center gap-7 text-sm'
            } font-medium text-slate-600 transition-all`}
          >
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-cobalt transition-colors flex items-center gap-1.5">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-50 text-cobalt border border-blue-100">
                Starts {starterPriceDisplay}
              </span>
            </a>
            <a href="#advantage" className="hover:text-cobalt transition-colors">The Advantage</a>
            <a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a>
          </nav>

          {/* Header Action Buttons (Clean & Minimal: Desktop CTA & Mobile Hamburger) */}
          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-slate-950 hover:bg-black text-white font-heading font-semibold transition-all shadow-xs ${
                isScrolled ? 'text-xs py-1.5 px-3' : 'text-xs'
              }`}
            >
              <span>View Packages</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden rounded-full text-slate-700 hover:bg-slate-100 p-1.5 transition-colors cursor-pointer flex items-center justify-center ${
                isScrolled ? 'h-8 w-8' : 'h-9 w-9'
              }`}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav"
            className={`pointer-events-auto transition-all animate-fadeIn ${
              isScrolled
                ? 'max-w-xl mx-auto mt-2 rounded-3xl border border-slate-200/90 bg-white/98 backdrop-blur-xl p-5 shadow-2xl space-y-3'
                : 'md:hidden border-b border-slate-200 bg-white/98 px-5 py-4 space-y-3 shadow-lg'
            }`}
          >
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">How It Works</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt flex items-center justify-between">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-cobalt">Starts {starterPriceDisplay}</span>
            </a>
            <a href="#advantage" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">The Advantage</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">FAQ</a>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={`tel:${PHONE_TEL}`}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
              >
                <IconPhone className="w-3.5 h-3.5 text-cobalt" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent('Hi Pace Sites! I want to build a website.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-whatsapp hover:bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <IconWhatsApp className="w-3.5 h-3.5 fill-current" />
                <span>Chat with Us on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================================================================= */}
      {/* MAIN CONTENT LANDMARK                                             */}
      {/* ================================================================= */}
      <main id="main-content">
        {/* =============================================================== */}
        {/* 2. HERO SECTION                                                 */}
        {/* =============================================================== */}
        <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-dot-grid">
          {/* Ambient Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle -z-10" />

          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            {/* Pill Tag (Responsive Wrapping on Small Phones) */}
            <div className="inline-flex items-center justify-center flex-wrap gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs text-slate-700 mb-6 shadow-2xs max-w-full">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="font-heading font-semibold text-ink">Rapid 48-Hour Delivery Available</span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="text-cobalt font-semibold">Websites from {starterPriceDisplay}</span>
            </div>

            {/* Elevated H1 */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-ink tracking-tight max-w-4xl mx-auto leading-[1.14]">
              Dominate Your Market with a <span className="bg-gradient-to-r from-cobalt via-blue-600 to-cyan-500 bg-clip-text text-transparent">Blazing-Fast</span> Website.
            </h1>

            {/* Value Subtitle */}
            <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We engineer custom, mobile-first websites for modern businesses. Sub-second response times on 4G/5G mobile, {zeroHostingDisplay} mandatory hosting fees, and instant 1-tap WhatsApp lead capture.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#pricing"
                className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-cobalt hover:bg-blue-700 text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Packages & Pricing</span>
                <IconArrowRight className="w-4 h-4 text-cyan-200" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent('Hi Pace Sites! I want to build a blazing-fast website.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-heading font-semibold text-sm sm:text-base transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <IconWhatsApp className="w-4 h-4 text-emerald-600 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Industry Relevance Micro-Showcase */}
            <div className="mt-12 pt-8 border-t border-slate-200/60 max-w-4xl mx-auto">
              <p className="text-[11px] font-heading font-semibold uppercase tracking-wider text-slate-500 mb-3.5">
                Engineered For High-Converting Local Businesses
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                {[
                  'Medical Clinics & Doctors',
                  'E-Commerce & Retail',
                  'Local Trades & Services',
                  'Cafes & Restaurants',
                  'Real Estate & Builders',
                  'Consultants & Agencies',
                ].map((ind, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs font-medium text-slate-700 shadow-2xs hover:border-cobalt/40 hover:text-cobalt transition-colors"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 3. WHAT YOU NEED TO GET STARTED (BUYER PREPARATION REASSURANCE) */}
        {/* =============================================================== */}
        <section className="py-12 border-t border-slate-200 bg-white">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5 mb-5">
                <div>
                  <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-cobalt">Zero Tech Hassle</span>
                  <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink mt-0.5">
                    What do you need to provide?
                  </h2>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200/80">
                  <IconCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>We handle all the coding & setup</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-100/70 text-cobalt flex items-center justify-center font-heading font-bold text-xs shrink-0">1</div>
                  <div>
                    <h3 className="font-heading font-semibold text-xs sm:text-sm text-ink">Business Name</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Your official business or clinic name.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-100/70 text-cobalt flex items-center justify-center font-heading font-bold text-xs shrink-0">2</div>
                  <div>
                    <h3 className="font-heading font-semibold text-xs sm:text-sm text-ink">Services List</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Bulleted list of what you offer & prices.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-100/70 text-cobalt flex items-center justify-center font-heading font-bold text-xs shrink-0">3</div>
                  <div>
                    <h3 className="font-heading font-semibold text-xs sm:text-sm text-ink">Logo & Photos</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Or we source curated licensed visuals.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-100/70 text-cobalt flex items-center justify-center font-heading font-bold text-xs shrink-0">4</div>
                  <div>
                    <h3 className="font-heading font-semibold text-xs sm:text-sm text-ink">WhatsApp & Phone</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Where customer leads route instantly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 4. HOW IT WORKS (SIMPLE 3-STEP PROCESS)                         */}
        {/* =============================================================== */}
        <section id="how-it-works" className="py-16 sm:py-24 border-t border-slate-200 bg-surface/30 scroll-mt-20">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs">
                Simple 3-Step Journey
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
                How Your Website Goes Live
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                No technical jargon or endless meetings. We do all the coding, performance tuning, and cloud deployment.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Step 1 */}
              <div className="p-7 rounded-3xl bg-white border border-slate-200 hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">01</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-cobalt text-[11px] font-semibold">10 Minutes</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">WhatsApp Brief</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Send us your business details, services, logo, and photos via WhatsApp. Zero tech skills or complicated forms required.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-7 rounded-3xl bg-white border border-slate-200 hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">02</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">48h – 5 Days</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">Private Live Preview</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our engineers code your custom website and send a live preview link to your phone. Review it and request revisions with ease.
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-7 rounded-3xl bg-white border border-slate-200 hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">03</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-semibold">Live & Launched</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">Launch & Get Leads</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We hook up your domain, verify Google search visibility, and hand you full control. Start turning clicks into WhatsApp orders.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 5. PRICING PACKAGES                                             */}
        {/* =============================================================== */}
        <section id="pricing" className="pt-20 sm:pt-28 pb-16 sm:pb-24 border-t border-slate-200 bg-white scroll-mt-28 sm:scroll-mt-36 overflow-x-clip">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Centered Section Header */}
            <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-slate-200 text-[11px] sm:text-xs font-heading font-semibold tracking-wider text-slate-700 uppercase mb-4 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
                <span>TRANSPARENT ONE-TIME PRICING • <span className="font-heading font-bold text-cobalt">{zeroHostingDisplay}</span> MANDATORY HOSTING</span>
              </div>

              <h2 className="font-heading font-extrabold text-[30px] sm:text-4xl lg:text-[44px] leading-[1.14] text-ink">
                Simple Pricing. Built for Speed.
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                One-time investment with sub-second edge performance, 2 included revision rounds, and zero recurring server bills.
              </p>

              {/* CURRENCY SWITCHER ('৳ BDT' vs '$ USD') */}
              <div className="mt-6 sm:mt-7 flex items-center justify-center">
                <div
                  role="group"
                  aria-label="Currency Selector"
                  className="relative inline-grid grid-cols-2 items-center p-1 rounded-full bg-surface border border-slate-200 shadow-2xs select-none min-w-[170px]"
                >
                  <div
                    className="spring-thumb absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink shadow-sm pointer-events-none"
                    style={{
                      transform: currency === 'USD' ? 'translateX(100%)' : 'translateX(0%)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setCurrency('BDT')}
                    aria-pressed={currency === 'BDT'}
                    className={`relative z-10 min-h-[38px] px-3.5 sm:px-4 rounded-full font-heading font-bold text-xs transition-colors cursor-pointer ${
                      currency === 'BDT' ? 'text-white' : 'text-slate-600 hover:text-ink'
                    }`}
                  >
                    ৳ BDT
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    aria-pressed={currency === 'USD'}
                    className={`relative z-10 min-h-[38px] px-3.5 sm:px-4 rounded-full font-heading font-bold text-xs transition-colors cursor-pointer ${
                      currency === 'USD' ? 'text-white' : 'text-slate-600 hover:text-ink'
                    }`}
                  >
                    $ USD
                  </button>
                </div>
              </div>

              {/* SYNCED TIER SELECTOR TABS */}
              <div className="mt-5 flex justify-center">
                <div
                  role="tablist"
                  aria-label="Select Pricing Tier"
                  className="relative inline-grid grid-cols-3 items-center w-full max-w-[430px] p-1 rounded-2xl bg-surface border border-slate-200 shadow-2xs select-none"
                >
                  <div
                    className="spring-thumb absolute top-1 bottom-1 left-1 w-[calc(33.333%-2.67px)] rounded-xl bg-white border border-slate-200 shadow-sm pointer-events-none"
                    style={{
                      transform: `translateX(${activePlanIndex * 100}%)`,
                    }}
                  />
                  {PLANS_CONFIG.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={activePlanIndex === idx}
                      aria-controls={`tabpanel-${p.id}`}
                      onClick={() => setActivePlanIndex(idx)}
                      className={`relative z-10 min-h-[40px] px-1.5 sm:px-2.5 rounded-xl font-heading font-bold text-[11px] sm:text-xs transition-colors cursor-pointer truncate ${
                        activePlanIndex === idx ? 'text-cobalt' : 'text-slate-600 hover:text-ink'
                      }`}
                    >
                      {p.tabLabel} <span className="font-normal text-[10px] sm:text-[11px] opacity-75">({p.prices[currency].display})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* PRICING CARDS SLIDING STAGE */}
            <div className="relative max-w-6xl mx-auto overflow-hidden py-8 sm:py-12 -my-6 px-4 pricing-carousel-stage touch-pan-y">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={() => { isDragging.current = false; }}
                className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none cursor-grab active:cursor-grabbing"
                style={{
                  transform: `translateX(calc(50% - (${activePlanIndex} * (var(--card-w) + var(--card-gap)) + (var(--card-w) / 2))))`,
                }}
              >
                {PLANS_CONFIG.map((plan, idx) => {
                  const planPriceData = plan.prices[currency];
                  const isSelected = activePlanIndex === idx;

                  const cardInner = (
                    <div className="h-full p-6 sm:p-8 flex flex-col justify-between relative z-10">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-heading font-bold text-xl text-ink">{plan.name}</h3>
                          {!plan.highlight && (
                            <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-slate-600 leading-relaxed">{plan.tagline}</p>

                        {/* Motion Graphics Highlight */}
                        <div className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[11px] text-emerald-800 font-semibold shadow-2xs">
                          <IconSparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{plan.motionHighlight}</span>
                        </div>

                        {/* Transparent Pricing Block */}
                        <div className="mt-5 mb-6 pb-6 border-b border-slate-200">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-heading font-black text-4xl sm:text-5xl text-ink tracking-tight">{planPriceData.display}</span>
                            <span className="text-xs text-slate-500 font-medium">{plan.period}</span>
                          </div>
                          <p className="text-[11px] text-cobalt mt-1.5 font-semibold flex items-center gap-1">
                            <IconLightning className="w-3.5 h-3.5 text-cobalt shrink-0" />
                            <span className="font-heading font-semibold text-xs text-cobalt">{plan.delivery}</span>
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
                        <ul className="space-y-3 text-xs sm:text-sm text-slate-600 mb-8">
                          {plan.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5">
                              <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                                <IconCheck className="w-3 h-3 text-emerald-600 stroke-[2.8]" />
                              </span>
                              <span className={`leading-snug ${fIdx === 1 ? 'font-semibold text-ink' : ''}`}>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Direct 1-Tap WhatsApp CTA Button */}
                      <a
                        href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(
                          `Hi Pace Sites! I am ready to get started with the ${plan.name} (${planPriceData.display}). Please share next steps!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`btn-shimmer w-full py-3.5 px-4 rounded-xl font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer active:scale-[0.98] flex items-center justify-center gap-1.5 ${
                          plan.highlight
                            ? 'bg-cobalt hover:bg-blue-700 text-white shadow-md'
                            : plan.id === 'starter'
                            ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs'
                            : 'bg-surface hover:bg-slate-100 border border-slate-300 text-ink'
                        }`}
                      >
                        <span>{planPriceData.btnText}</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  );

                  return (
                    <div
                      key={plan.id}
                      id={`tabpanel-${plan.id}`}
                      role="tabpanel"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          setActivePlanIndex(idx);
                        }
                      }}
                      style={{ width: 'var(--card-w)', marginRight: idx < PLANS_CONFIG.length - 1 ? 'var(--card-gap)' : 0 }}
                      className={`shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isSelected
                          ? 'scale-100 opacity-100 z-10'
                          : 'scale-[0.97] opacity-85 hover:opacity-100 cursor-pointer'
                      }`}
                      onClick={() => {
                        if (activePlanIndex !== idx) {
                          setActivePlanIndex(idx);
                        }
                      }}
                    >
                      <div className="relative pt-4 sm:pt-5 pb-2 h-full">
                        {plan.highlight && (
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30">
                            <span className="font-heading text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-cobalt text-white shadow-md flex items-center gap-1.5 whitespace-nowrap">
                              <IconStar className="w-3 h-3 text-amber-300 fill-current" />
                              <span>{plan.badge}</span>
                            </span>
                          </div>
                        )}

                        {plan.highlight ? (
                          <div
                            onMouseMove={handleCardMouseMove}
                            className={`card-featured-beam-shell pricing-card-shell h-full shadow-2xl transition-all duration-300 relative rounded-[24px] ${
                              isSelected ? 'ring-2 ring-cobalt/40' : ''
                            }`}
                          >
                            <div className="beam-spinner" />
                            <div className="card-featured-inner relative rounded-[22px] bg-white h-full">
                              <div className="glare-overlay" />
                              {cardInner}
                            </div>
                          </div>
                        ) : (
                          <div
                            onMouseMove={handleCardMouseMove}
                            className={`pricing-card-shell h-full rounded-[24px] bg-white border border-slate-200 shadow-card-soft hover:border-cobalt/40 hover:shadow-lg transition-all duration-300 relative overflow-hidden ${
                              isSelected ? 'ring-2 ring-cobalt/30 border-cobalt' : ''
                            }`}
                          >
                            <div className="glare-overlay" />
                            {cardInner}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Prev/Next Arrow Buttons and Dots */}
              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setActivePlanIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activePlanIndex === 0}
                  aria-label="Previous Pricing Tier"
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                    activePlanIndex === 0
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed opacity-40'
                      : 'border-slate-300 bg-white text-ink hover:bg-slate-50 hover:border-cobalt shadow-xs cursor-pointer'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Indicator Dots */}
                <div className="flex items-center gap-2">
                  {PLANS_CONFIG.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePlanIndex(idx)}
                      aria-label={`Go to pricing card ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activePlanIndex === idx ? 'w-6 bg-cobalt' : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActivePlanIndex((prev) => Math.min(PLANS_CONFIG.length - 1, prev + 1))}
                  disabled={activePlanIndex === PLANS_CONFIG.length - 1}
                  aria-label="Next Pricing Tier"
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                    activePlanIndex === PLANS_CONFIG.length - 1
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed opacity-40'
                      : 'border-slate-300 bg-white text-ink hover:bg-slate-50 hover:border-cobalt shadow-xs cursor-pointer'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Trust Reassurances & Accepted Payments Strip */}
            <div className="mt-8 pt-8 border-t border-slate-200 max-w-4xl mx-auto space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>48h to 5-Day Delivery Guarantee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{zeroHostingDisplay} Mandatory Server Hosting</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>2 Revision Rounds Included</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Full Code & Domain Ownership</span>
                </div>
              </div>

              {/* Accepted Payments Reassurance */}
              <div className="text-center">
                <p className="text-[11px] text-slate-500 font-medium">
                  Accepted Payments: <span className="font-semibold text-slate-700">bKash, Nagad, Bank Transfer, Visa / Mastercard</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 6. THE ADVANTAGE COMPARISON MATRIX                              */}
        {/* =============================================================== */}
        <section id="advantage" className="py-16 sm:py-24 border-t border-slate-200 bg-surface/30 scroll-mt-20">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs">
                The Pace Sites Advantage
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
                Stop Buying Slow Websites. Start Buying Results.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                See why businesses choose Pace Sites over traditional agencies and bloated WordPress setups.
              </p>
            </div>

            {/* Mobile & Desktop Scroll Cue */}
            <div className="sm:hidden text-center mb-2.5 text-[11px] font-medium text-slate-500 flex items-center justify-center gap-1">
              <span>Swipe table horizontally to compare</span>
              <IconArrowRight className="w-3 h-3 text-slate-400" />
            </div>

            <div className="max-w-4xl mx-auto overflow-x-auto touch-pan-x">
              <div className="min-w-[620px] rounded-3xl border border-slate-200 bg-white shadow-card-soft overflow-hidden">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80">
                      <th className="py-4 px-6 font-heading font-bold text-ink">Capabilities</th>
                      <th className="py-4 px-4 font-heading font-semibold text-slate-600">Traditional Agency</th>
                      <th className="py-4 px-4 font-heading font-semibold text-slate-600">DIY / WordPress</th>
                      <th className="py-4 px-6 font-heading font-bold text-cobalt bg-blue-50/60">Pace Sites Engine</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-4 px-6 font-medium text-ink">Sub-Second Load Time</td>
                      <td className="py-4 px-4 text-slate-600">4–6s Lag</td>
                      <td className="py-4 px-4 text-slate-600">3–5s Lag</td>
                      <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/30">
                        <div className="flex items-center gap-1.5">
                          <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>&lt;0.8s Global Edge</span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-medium text-ink">Delivery Turnaround</td>
                      <td className="py-4 px-4 text-slate-600">3–4 Weeks</td>
                      <td className="py-4 px-4 text-slate-600">Weeks of trial</td>
                      <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/30">
                        <div className="flex items-center gap-1.5">
                          <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>48h – 5 Days</span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-medium text-ink">Mandatory Annual Hosting</td>
                      <td className="py-4 px-4 text-slate-600">$100–$250/yr</td>
                      <td className="py-4 px-4 text-slate-600">$60–$150/yr</td>
                      <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/30">
                        <div className="flex items-center gap-1.5">
                          <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{zeroHostingDisplay} Server Bills</span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-medium text-ink">1-Tap WhatsApp Lead Funnel</td>
                      <td className="py-4 px-4 text-slate-600">Rare / Clunky</td>
                      <td className="py-4 px-4 text-slate-600">Extra Plugin</td>
                      <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/30">
                        <div className="flex items-center gap-1.5">
                          <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Built-in Native</span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-medium text-ink">60fps Motion Graphics</td>
                      <td className="py-4 px-4 text-slate-600">Expensive Add-on</td>
                      <td className="py-4 px-4 text-slate-600">Slows down site</td>
                      <td className="py-4 px-6 font-bold text-emerald-600 bg-blue-50/30">
                        <div className="flex items-center gap-1.5">
                          <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Included in All Plans</span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-slate-400 text-center">
                * Comparison based on standard agency retainers, shared cPanel WordPress hosting, and typical market averages as of 2026.
              </p>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 7. FAQ SECTION                                                  */}
        {/* =============================================================== */}
        <section id="faq" className="py-16 sm:py-24 border-t border-slate-200 bg-white scroll-mt-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-cobalt mb-2">FAQ</p>
              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-ink">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                    aria-controls={`faq-answer-${idx}`}
                    className="w-full flex items-center justify-between text-left font-heading font-semibold text-sm sm:text-base text-ink cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="text-cobalt font-bold text-base transition-transform duration-200">
                      {openFaq === idx ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === idx && (
                    <p id={`faq-answer-${idx}`} className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fadeIn">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 8. CONVERSION CARD ("UNDER BLOCK" MATCHING REFERENCE IMAGE 2)   */}
        {/* =============================================================== */}
        <section className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Encapsulated Dark Rounded Card with Ambient Lighting */}
            <div className="relative rounded-3xl p-8 sm:p-14 text-center text-white bg-gradient-to-b from-[#111C36] via-[#0B1528] to-[#070D1B] border border-blue-900/50 shadow-2xl overflow-hidden">
              {/* Subtle Blue Ambient Orb */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center">
                {/* Pill Badge matching reference image */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-heading font-semibold text-cyan-300 mb-6 shadow-xs">
                  <IconLightning className="w-3.5 h-3.5 text-amber-400" />
                  <span>Rapid 48-Hour Delivery</span>
                </div>

                <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight max-w-xl mx-auto">
                  Ready to upgrade your business with a blazing-fast website?
                </h2>

                <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Get your site live in 48 hours starting at just {starterPriceDisplay}.
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent('Hi Pace Sites! I am ready to get started.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-heading font-bold text-sm sm:text-base transition-all shadow-lg shadow-amber-500/20 active:scale-[0.98] inline-flex items-center gap-2 cursor-pointer hover:shadow-xl"
                >
                  <span>Chat with Us on WhatsApp</span>
                  <IconArrowRight className="w-4 h-4 text-slate-950" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* 9. GLOBAL FOOTER (CLEAN MINIMAL MATCHING REFERENCE)               */}
      {/* ================================================================= */}
      <footer className="py-12 border-t border-slate-200 bg-white text-xs text-slate-600 text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Logo */}
          <div className="flex justify-center mb-4">
            <a href="#" aria-label="Pace Sites Home">
              <img src="/logo-full.svg" alt="Pace Sites — Home" className="h-7 sm:h-8 w-auto object-contain" />
            </a>
          </div>

          {/* Physical Banani Office & Direct Contacts */}
          <p className="text-xs text-slate-500 mb-2">
            {OFFICE_ADDRESS}
          </p>

          <p className="text-xs text-slate-500 mb-4 font-normal">
            © {new Date().getFullYear()} Pace Sites. All rights reserved.
          </p>

          {/* Verified Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs font-medium text-slate-700">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-cobalt transition-colors inline-flex items-center gap-1">
              <IconPhone className="w-3.5 h-3.5 text-cobalt" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a href={`mailto:${EMAIL_CONTACT}`} className="hover:text-cobalt transition-colors">
              {EMAIL_CONTACT}
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_RAW}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-700 transition-colors font-semibold text-emerald-600 inline-flex items-center gap-1"
            >
              <IconWhatsApp className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </a>
            <a
              href="/downloads/pacesites-brand-logo-pack.zip"
              download
              className="hover:text-cobalt transition-colors text-slate-500 hover:text-ink inline-flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Brand Assets (ZIP)</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
