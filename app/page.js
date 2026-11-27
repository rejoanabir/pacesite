'use client';

import { useState, useRef, useEffect } from 'react';

// =====================================================================
// GLOBAL CONSTANTS & CONFIGURATION (CENTRALIZED SOURCE OF TRUTH)
// =====================================================================
const CANONICAL_DOMAIN = 'https://pacesites.pages.dev';
const WHATSAPP_RAW = '8801870633866';
const EMAIL_CONTACT = 'veltusstudio@gmail.com';
const LOCATION_NOTE = '100% Remote Digital Studio • Serving Clients Across Bangladesh & Worldwide';
const SUPPORT_HOURS = 'Saturday – Thursday: 9:00 AM – 10:00 PM BST | Friday: 2:00 PM – 10:00 PM BST';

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
    deliveryNote: 'Clock begins once content brief & 50% deposit are confirmed.',
    motionHighlight: 'Kinetic 1-Tap WhatsApp Micro-Interactions',
    highlight: false,
    ctaStyle: 'amber',
    supportScope: '7-Day Post-Launch Warranty & Launch Verification',
    prices: {
      BDT: {
        display: '৳2,999',
        raw: 2999,
        btnText: 'Choose Starter (৳2,999)',
        domainNote: 'Connect your existing domain for ৳0, or add new .com at actual registry cost (~৳1,400/yr)',
        hostingNote: '৳0 mandatory hosting fees forever on Cloudflare Edge',
      },
      USD: {
        display: '$29',
        raw: 29,
        btnText: 'Choose Starter ($29)',
        domainNote: 'Connect your existing domain for $0, or add new .com at actual registry cost (~$12/yr)',
        hostingNote: '$0 mandatory hosting fees forever on Cloudflare Edge',
      },
    },
    features: [
      '1 High-Converting, Mobile-First Landing Page',
      'Kinetic Micro-Interactions & 1-Tap Animated Buttons',
      '1-Click WhatsApp & Direct Phone Call Routing',
      'Sub-Second Load Time (<800ms LCP on 4G Networks)',
      'Google Search & Search Visibility Setup',
      '48-Hour Live Delivery Guarantee',
      '2 Full Rounds of Iterative Revisions Included',
      'Full Code & Git Repository Handover',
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
    deliveryNote: 'Clock begins once content brief & 50% deposit are confirmed.',
    motionHighlight: 'Custom Scroll Reveals & Animated Lead Funnels',
    highlight: true,
    ctaStyle: 'cobalt',
    supportScope: '1 Month Free Post-Launch Content Updates',
    prices: {
      BDT: {
        display: '৳6,999',
        raw: 6999,
        btnText: 'Choose Business Growth (৳6,999)',
        domainNote: 'Connect your existing domain for ৳0, or add new .com at actual registry cost (~৳1,400/yr)',
        hostingNote: '৳0 mandatory hosting fees forever on Cloudflare Edge',
      },
      USD: {
        display: '$69',
        raw: 69,
        btnText: 'Choose Business Growth ($69)',
        domainNote: 'Connect your existing domain for $0, or add new .com at actual registry cost (~$12/yr)',
        hostingNote: '$0 mandatory hosting fees forever on Cloudflare Edge',
      },
    },
    features: [
      'Up to 5 Custom High-Converting Pages',
      'Custom Motion Graphics & Scroll-Reveal Visuals',
      'Attention-Grabbing WhatsApp Lead Pulse Buttons',
      'Local SEO Ranking & Search Visibility Setup',
      'Interactive Lead Inquiry Form with Instant Routing',
      'Sub-Second Load Time (<800ms LCP on 4G Networks)',
      '1 Month Free Post-Launch Content Updates Included',
      '2 Full Rounds of Iterative Revisions Included',
      'Curated Royalty-Free Licensed Photography Included',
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
    deliveryNote: 'Clock begins once content brief & 50% deposit are confirmed.',
    motionHighlight: 'Full 3D-Style Kinetic Motion & Catalog Reveals',
    highlight: false,
    ctaStyle: 'slate',
    supportScope: '3 Months Free Priority Content Updates & Tuning',
    prices: {
      BDT: {
        display: '৳14,999',
        raw: 14999,
        btnText: 'Choose Market Leader (৳14,999)',
        domainNote: 'FREE .com Domain Included for 1st Year (standard ~$12/yr renewal thereafter)',
        hostingNote: '৳0 mandatory hosting fees forever on Cloudflare Edge',
      },
      USD: {
        display: '$149',
        raw: 149,
        btnText: 'Choose Market Leader ($149)',
        domainNote: 'FREE .com Domain Included for 1st Year (standard ~$12/yr renewal thereafter)',
        hostingNote: '$0 mandatory hosting fees forever on Cloudflare Edge',
      },
    },
    features: [
      'Up to 10 Custom Pages or Full Product Catalog',
      'Full Motion Graphics Suite: 3D-Style Kinetic Visuals',
      'Interactive Product Catalog Reveals & Micro-Storytelling',
      'FREE .com Domain Registration Included for 1st Year',
      'VIP Speed Tuning (Google PageSpeed 98+ Target)',
      'Advanced WhatsApp Product Catalog Routing',
      'Interactive Lead & Booking Inquiry Engine',
      '3 Months Free Content Updates & Priority Support',
      'Full Git Repository & Cloudflare Account Transfer',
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

function IconStar({ className = 'w-3.5 h-3.5' }) {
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

function IconArrowRight({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconClock({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function IconGitHub({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function IconExternalLink({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [currency, setCurrency] = useState('BDT'); // 'BDT' or 'USD'
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openTerm, setOpenTerm] = useState(null);

  // Quick Lead Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryBusiness, setInquiryBusiness] = useState('');
  const [inquiryPlan, setInquiryPlan] = useState('growth');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const headerRef = useRef(null);
  const tablistRef = useRef(null);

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

  // Accessibility: Close mobile menu on Escape key or outside click
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (mobileMenuOpen && headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  // Accessibility: W3C ARIA arrow navigation for tablist
  const handleTablistKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActivePlanIndex((prev) => (prev + 1) % PLANS_CONFIG.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActivePlanIndex((prev) => (prev - 1 + PLANS_CONFIG.length) % PLANS_CONFIG.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActivePlanIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActivePlanIndex(PLANS_CONFIG.length - 1);
    }
  };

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

  // Handle Quick Inquiry Submission
  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;

    const chosenPlan = PLANS_CONFIG.find((p) => p.id === inquiryPlan) || PLANS_CONFIG[1];
    const text = `Hi Pace Sites! I would like to inquire about a website project:
• Name: ${inquiryName.trim()}
• Phone/WhatsApp: ${inquiryPhone.trim()}
• Business Details: ${inquiryBusiness.trim() || 'N/A'}
• Selected Package: ${chosenPlan.name} (${chosenPlan.prices[currency].display})
Please share the next steps and private preview timeline!`;

    window.open(`https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(text)}`, '_blank');
    setInquirySubmitted(true);
  };

  const starterPriceDisplay = PLANS_CONFIG[0].prices[currency].display;
  const growthPriceDisplay = PLANS_CONFIG[1].prices[currency].display;
  const marketLeaderPriceDisplay = PLANS_CONFIG[2].prices[currency].display;
  const zeroHostingDisplay = currency === 'BDT' ? '৳0' : '$0';

  const faqs = [
    {
      q: `Why is the starter package only ${starterPriceDisplay}?`,
      a: 'We engineer our sites directly on high-speed serverless edge clouds (Next.js & Cloudflare Anycast). By cutting out bloated legacy WordPress hosting, expensive server management, and agency overhead, we deliver sub-second performance at a fair, accessible entry price.',
    },
    {
      q: 'Do all packages include custom motion graphics?',
      a: 'Yes. Every Pace Sites website includes kinetic micro-interactions, smooth scroll reveals, and high-performance animations engineered directly in lightweight code without slowing down your Google PageSpeed.',
    },
    {
      q: 'How does domain registration work?',
      a: `For Starter (${starterPriceDisplay}) and Business Growth (${growthPriceDisplay}), you can easily link your existing domain at ৳0, or we can register a brand-new .com domain on your behalf at actual registry cost (~$12–$14 or ~৳1,400/yr). For Market Leader (${marketLeaderPriceDisplay}), your 1st year .com domain registration is completely free. Subsequent yearly domain renewals are at standard registrar cost with zero agency markup.`,
    },
    {
      q: 'Are there any hidden monthly or annual server bills?',
      a: `Zero. Traditional agencies charge clients $100–$250/year in server fees for slow shared hosting. We deploy your site on Cloudflare’s global edge network with ${zeroHostingDisplay} mandatory hosting fees forever.`,
    },
    {
      q: 'How will visitors reach my business through the website?',
      a: 'With one tap, mobile visitors can instantly launch a pre-formatted WhatsApp chat with your team, dial your direct phone number, or submit a quick inquiry form that routes alerts straight to your WhatsApp and email.',
    },
    {
      q: 'What is included in post-launch content updates?',
      a: 'Starter includes a 7-day post-launch warranty and verification window. Business Growth includes 1 full month of free content updates. Market Leader includes 3 months of priority updates and tuning. Updates cover text revisions, image swaps, pricing edits, and contact updates.',
    },
    {
      q: 'Who owns the website code and assets after launch?',
      a: 'You do. Upon final approval and handover, 100% of the code repository, Cloudflare account deployment, and domain DNS records belong entirely to you with zero vendor lock-in.',
    },
    {
      q: 'When does the 48-Hour delivery guarantee clock start?',
      a: 'The delivery clock begins immediately after you submit your business details (services, logo/photos, contact info) and confirm the initial 50% project deposit.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-ink selection:bg-cobalt/10 selection:text-cobalt relative font-sans">
      {/* ================================================================= */}
      {/* 1. SEAMLESS FLOATING MORPHING HEADER (SITELIFT MOTION DYNAMICS)   */}
      {/* ================================================================= */}
      <header
        ref={headerRef}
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
          {/* Logo */}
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
              isScrolled ? 'md:flex items-center gap-4 lg:gap-5 text-xs' : 'md:flex items-center gap-6 text-sm'
            } font-medium text-slate-600 transition-all`}
          >
            <a href="#how-it-works" className="hover:text-cobalt transition-colors">How It Works</a>
            <a href="#projects" className="hover:text-cobalt transition-colors font-semibold text-slate-800 flex items-center gap-1.5">
              <span>Work</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </a>
            <a href="#pricing" className="hover:text-cobalt transition-colors flex items-center gap-1.5">
              <span>Packages</span>
              <span className="font-heading text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-50 text-cobalt border border-blue-100">
                Starts {starterPriceDisplay}
              </span>
            </a>
            <a href="#advantage" className="hover:text-cobalt transition-colors">The Advantage</a>
            <a href="#inquiry" className="hover:text-cobalt transition-colors">Instant Quote</a>
            <a href="#faq" className="hover:text-cobalt transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-cobalt transition-colors">Contact</a>
          </nav>

          {/* Header Action Buttons (Clean & Minimal: GitHub, Desktop CTA & Mobile Hamburger) */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/rejoanabir"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200/90 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-ink font-heading font-semibold text-xs transition-colors shadow-2xs"
              title="Explore @rejoanabir on GitHub"
            >
              <IconGitHub className="w-3.5 h-3.5 fill-current" />
              <span>GitHub</span>
            </a>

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

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-nav"
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } pointer-events-auto transition-all animate-fadeIn ${
            isScrolled
              ? 'max-w-xl mx-auto mt-2 rounded-3xl border border-slate-200/90 bg-white/98 backdrop-blur-xl p-5 shadow-2xl space-y-3'
              : 'md:hidden border-b border-slate-200 bg-white/98 px-5 py-4 space-y-3 shadow-lg'
          }`}
        >
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">How It Works</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt flex items-center justify-between">
            <span className="font-semibold text-slate-900">Featured Work &amp; Projects</span>
            <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">SlipDo &amp; Live Sites</span>
          </a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt flex items-center justify-between">
            <span>Packages</span>
            <span className="font-heading text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-cobalt">Starts {starterPriceDisplay}</span>
          </a>
          <a href="#advantage" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">The Advantage</a>
          <a href="#inquiry" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">Instant Quote</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">FAQ</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700 hover:text-cobalt">Contact</a>
          <a
            href="https://github.com/rejoanabir"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-slate-700 hover:text-cobalt flex items-center justify-between border-t border-slate-100 pt-3"
          >
            <span className="flex items-center gap-2">
              <IconGitHub className="w-4 h-4 fill-current text-slate-800" />
              <span>GitHub Profile</span>
            </span>
            <span className="text-[11px] text-slate-500 font-mono">@rejoanabir ↗</span>
          </a>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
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
      </header>

      {/* ================================================================= */}
      {/* MAIN CONTENT LANDMARK                                             */}
      {/* ================================================================= */}
      <main id="main-content">
        {/* =============================================================== */}
        {/* 2. HERO SECTION                                                 */}
        {/* =============================================================== */}
        <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-dot-grid">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle -z-10" />

          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            {/* Pill Tag */}
            <div className="inline-flex items-center justify-center flex-wrap gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs text-slate-700 mb-6 shadow-2xs max-w-full">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="font-heading font-semibold text-ink">Rapid 48-Hour Delivery Available</span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="text-cobalt font-semibold">One-Time Pricing from {starterPriceDisplay}</span>
            </div>

            {/* Elevated H1 */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-ink tracking-tight max-w-4xl mx-auto leading-[1.14]">
              Dominate Your Market with a <span className="bg-gradient-to-r from-cobalt via-blue-600 to-cyan-500 bg-clip-text text-transparent">Blazing-Fast</span> Website.
            </h1>

            {/* Value Subtitle */}
            <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We engineer custom, mobile-first websites for modern businesses. Sub-second response times on 4G networks (&lt;800ms LCP), {zeroHostingDisplay} mandatory hosting fees, and instant 1-tap WhatsApp lead capture.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#pricing"
                className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-cobalt hover:bg-blue-700 text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Packages &amp; Pricing</span>
                <IconArrowRight className="w-4 h-4 text-cyan-200" />
              </a>
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-heading font-semibold text-sm sm:text-base transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>View Live Work &amp; SlipDo</span>
                <IconExternalLink className="w-4 h-4 text-slate-600" />
              </a>
            </div>

            {/* Industry Relevance Micro-Showcase */}
            <div className="mt-12 pt-8 border-t border-slate-200/60 max-w-4xl mx-auto">
              <p className="text-[11px] font-heading font-semibold uppercase tracking-wider text-slate-500 mb-3.5">
                Engineered For High-Converting Businesses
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
        {/* 3. HOW IT WORKS (SIMPLE 3-STEP PROCESS)                         */}
        {/* =============================================================== */}
        <section id="how-it-works" className="py-16 sm:py-24 border-t border-slate-200 bg-white scroll-mt-20">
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
              <div className="p-7 rounded-3xl bg-surface/40 border border-slate-200 hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">01</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-cobalt text-[11px] font-semibold">10 Minutes</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">WhatsApp Brief & 50% Deposit</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Send your business name, services list, logo/photos, and WhatsApp number. Once your 50% deposit is received, your delivery timer begins immediately.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-7 rounded-3xl bg-surface/40 border border-slate-200 hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">02</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">48h – 5 Days</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">Private Live Preview</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our engineers code your website and send a live preview link directly to your phone. Review it and request your 2 included revision rounds.
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-7 rounded-3xl bg-surface/40 border border-slate-200 hover:border-cobalt/40 transition-all hover:-translate-y-1 shadow-card-soft relative group">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-cobalt/30 group-hover:text-cobalt transition-colors">03</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-semibold">Live & Launched</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">Final Approval & Domain Launch</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Upon your complete satisfaction, the remaining 50% balance is settled. We connect your custom domain, hand over 100% code ownership, and launch live.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 4. REAL PROJECTS & PRODUCTION BUILDS (AUTHENTIC PROOF)          */}
        {/* =============================================================== */}
        <section id="projects" className="py-16 sm:py-24 border-t border-slate-200 bg-white scroll-mt-20">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Centered Section Header */}
            <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[11px] sm:text-xs font-heading font-semibold tracking-wider text-cobalt uppercase mb-4 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-cobalt animate-pulse"></span>
                <span>REAL PRODUCTION WORK • VERIFIED CODE</span>
              </div>

              <h2 className="font-heading font-extrabold text-[30px] sm:text-4xl lg:text-[44px] leading-[1.14] text-ink">
                Built for Speed. Proven in Production.
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                We don&apos;t show mockups. Explore real, working web applications, mobile platforms, and open-source code engineered for real users and zero downtime.
              </p>
            </div>

            {/* Projects Grid */}
            <div className="space-y-10 sm:space-y-12">
              {/* Project 1: SlipDo - Featured Bento Showcase */}
              <div className="rounded-3xl border border-slate-200 bg-surface/30 hover:border-slate-300 transition-all p-6 sm:p-8 lg:p-10 shadow-card-soft overflow-hidden group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full text-xs font-heading font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        Live Production SaaS
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Web SaaS &amp; Digital Utility
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink leading-tight">
                      SlipDo — Digital Receipt &amp; Invoicing SaaS
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      A lightweight, mobile-first receipt generator engineered for retail stores, freelance businesses, and service providers. Features 5 customizable branded templates, thermal POS receipt formatting, multi-currency support (BDT / USD / EUR), client-side instant PDF export, and seamless 1-click WhatsApp customer delivery.
                    </p>

                    {/* Feature Badges Grid */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                        <span className="text-[11px] font-heading font-semibold text-slate-600 block">Print Formats</span>
                        <span className="text-xs font-heading font-bold text-ink">5 Layouts + Thermal POS</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                        <span className="text-[11px] font-heading font-semibold text-slate-600 block">Delivery</span>
                        <span className="text-xs font-heading font-bold text-emerald-700">1-Click WhatsApp</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                        <span className="text-[11px] font-heading font-semibold text-slate-600 block">Multi-Currency</span>
                        <span className="text-xs font-heading font-bold text-ink">BDT / USD / EUR</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                        <span className="text-[11px] font-heading font-semibold text-slate-600 block">Database</span>
                        <span className="text-xs font-heading font-bold text-ink">Supabase PostgreSQL</span>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="pt-2">
                      <p className="text-[11px] font-heading font-semibold uppercase tracking-wider text-slate-600 mb-2">Tech Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel Edge'].map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <a
                        href="https://slipdo.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-cobalt hover:bg-blue-700 text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-all active:scale-[0.98]"
                      >
                        <span>Launch SlipDo Live</span>
                        <IconExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="https://github.com/rejoanabir/slipdo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-heading font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-2xs transition-all"
                      >
                        <IconGitHub className="w-4 h-4 fill-current text-slate-900" />
                        <span>GitHub Repo</span>
                        <IconExternalLink className="w-3 h-3 text-slate-600" />
                      </a>
                    </div>
                  </div>

                  {/* Visual Preview */}
                  <div className="lg:col-span-6 relative">
                    <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-lg group-hover:shadow-xl transition-shadow overflow-hidden">
                      <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-100 bg-slate-50 rounded-t-xl mb-2 text-[11px] text-slate-500 font-mono">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                          <span className="ml-2 font-medium text-slate-600">slipdo.vercel.app</span>
                        </span>
                        <span className="text-emerald-700 font-semibold text-[10px]">● Live</span>
                      </div>
                      <img
                        src="/projects/slipdo-preview.jpg"
                        alt="SlipDo SaaS Dashboard & Invoicing Interface"
                        className="w-full h-auto rounded-xl object-cover object-top max-h-[380px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid 2: Portfolio & Vodraft side-by-side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Project 2: Personal Portfolio & Engineering Hub */}
                <div className="rounded-3xl border border-slate-200 bg-surface/30 hover:border-slate-300 transition-all p-6 sm:p-8 shadow-card-soft flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-heading font-bold bg-blue-50 text-cobalt border border-blue-200/80">
                        Live Portfolio
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Personal Showcase
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-ink leading-tight">
                      Abir. — Engineering Hub &amp; Portfolio
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      The official personal portfolio and engineering hub for Md Rejoan Abir. Crafted with Swiss editorial aesthetics, kinetic scroll micro-interactions, dark mode constellation particle canvas, and interactive selectable-text CV.
                    </p>

                    <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xs overflow-hidden my-4">
                      <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-100 bg-slate-50 rounded-t-xl mb-2 text-[11px] text-slate-500 font-mono">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="ml-1.5 font-medium text-slate-600">rejoanabir.xyz</span>
                        </span>
                        <span className="text-cobalt font-semibold text-[10px]">100% PageSpeed</span>
                      </div>
                      <img
                        src="/projects/portfolio-preview.jpg"
                        alt="Md Rejoan Abir Official Portfolio Website"
                        className="w-full h-48 sm:h-56 object-cover object-top rounded-xl"
                        loading="lazy"
                      />
                    </div>

                    {/* Tech Stack Pills */}
                    <div>
                      <p className="text-[11px] font-heading font-semibold uppercase tracking-wider text-slate-600 mb-2">Tech Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['HTML5', 'Modern CSS3', 'JavaScript ES6+', 'GitHub Pages'].map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70 flex flex-wrap items-center gap-3 mt-6">
                    <a
                      href="https://rejoanabir.xyz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-cobalt hover:bg-blue-700 text-white font-heading font-bold text-xs inline-flex items-center gap-1.5 shadow-xs transition-all active:scale-[0.98]"
                    >
                      <span>Visit Live Site</span>
                      <IconExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://github.com/rejoanabir/rejoanabir.github.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-heading font-semibold text-xs inline-flex items-center gap-1.5 shadow-2xs transition-all"
                    >
                      <IconGitHub className="w-3.5 h-3.5 fill-current text-slate-900" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href="https://rejoanabir.xyz/resume.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-heading font-semibold text-xs inline-flex items-center gap-1.5 shadow-2xs transition-all"
                    >
                      <span>Online CV</span>
                      <IconExternalLink className="w-3 h-3 text-slate-600" />
                    </a>
                  </div>
                </div>

                {/* Project 3: Vodraft AI */}
                <div className="rounded-3xl border border-slate-200 bg-surface/30 hover:border-slate-300 transition-all p-6 sm:p-8 shadow-card-soft flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-heading font-bold bg-purple-50 text-purple-700 border border-purple-200/80">
                        Flagship Mobile App
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Android Voice &amp; AI
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-ink leading-tight">
                      Vodraft AI — Voice Dictation for Android
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      System-wide Android voice recording utility triggered from Quick Settings. Transcribes audio via Groq Whisper and eliminates speech stutters, repetitions, and filler words using Llama AI before inserting clean text directly at cursor position.
                    </p>

                    <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xs overflow-hidden my-4">
                      <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-100 bg-slate-50 rounded-t-xl mb-2 text-[11px] text-slate-500 font-mono">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="ml-1.5 font-medium text-slate-600">rejoanabir.xyz/vodraft</span>
                        </span>
                        <span className="text-purple-700 font-semibold text-[10px]">Android APK</span>
                      </div>
                      <img
                        src="/projects/vodraft-preview.webp"
                        alt="Vodraft AI Voice Dictation Android Showcase"
                        className="w-full h-48 sm:h-56 object-cover object-center rounded-xl"
                        loading="lazy"
                      />
                    </div>

                    {/* Tech Stack Pills */}
                    <div>
                      <p className="text-[11px] font-heading font-semibold uppercase tracking-wider text-slate-600 mb-2">Tech Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Kotlin', 'Jetpack Compose', 'Whisper API', 'Android SDK'].map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70 flex flex-wrap items-center gap-3 mt-6">
                    <a
                      href="https://rejoanabir.xyz/vodraft/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-cobalt hover:bg-blue-700 text-white font-heading font-bold text-xs inline-flex items-center gap-1.5 shadow-xs transition-all active:scale-[0.98]"
                    >
                      <span>Explore Vodraft</span>
                      <IconExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* GitHub Profile Banner Callout */}
              <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white p-7 sm:p-9 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-heading font-semibold tracking-wider text-cyan-300 uppercase">
                      <IconGitHub className="w-3.5 h-3.5 fill-current" />
                      <span>Open Source &amp; Engineering Repositories</span>
                    </div>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                      Explore All Source Code &amp; Repositories on GitHub
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Review commit histories, architectural setups, and open-source contributions directly on the official GitHub profile: <span className="text-white font-mono font-medium">@rejoanabir</span>.
                    </p>
                  </div>
                  <a
                    href="https://github.com/rejoanabir"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg transition-all active:scale-[0.98]"
                  >
                    <IconGitHub className="w-4 h-4 fill-current text-slate-950" />
                    <span>Visit @rejoanabir on GitHub</span>
                    <IconExternalLink className="w-3.5 h-3.5 text-slate-700" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 5. TRANSPARENT PRICING PACKAGES                                 */}
        {/* =============================================================== */}
        <section id="pricing" className="pt-20 sm:pt-28 pb-16 sm:pb-24 border-t border-slate-200 bg-[#FAFAFA] scroll-mt-28 sm:scroll-mt-36 overflow-x-clip">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Centered Section Header */}
            <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] sm:text-xs font-heading font-semibold tracking-wider text-slate-700 uppercase mb-4 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
                <span>TRANSPARENT ONE-TIME PRICING • <span className="font-heading font-bold text-cobalt">{zeroHostingDisplay}</span> MANDATORY HOSTING</span>
              </div>

              <h2 className="font-heading font-extrabold text-[30px] sm:text-4xl lg:text-[44px] leading-[1.14] text-ink">
                Simple Pricing. Built for Speed.
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                One-time investment with sub-second edge performance, 2 included revision rounds, and zero recurring monthly server fees.
              </p>

              {/* CURRENCY SWITCHER ('৳ BDT' vs '$ USD') */}
              <div className="mt-6 sm:mt-7 flex items-center justify-center">
                <div
                  role="group"
                  aria-label="Currency Selector"
                  className="relative inline-grid grid-cols-2 items-center p-1 rounded-full bg-white border border-slate-200 shadow-2xs select-none min-w-[170px]"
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

              {/* Currency Explanation Note */}
              <p className="mt-2 text-[11px] text-slate-500">
                Fixed exchange equivalents for local and international clients. No currency conversion markups.
              </p>

              {/* TWO-LINE PRICING TIER SELECTOR TAB BAR (MATCHING USER SPECIFICATION) */}
              <div className="mt-5 flex justify-center px-2">
                <div
                  ref={tablistRef}
                  role="tablist"
                  aria-label="Select Pricing Tier"
                  onKeyDown={handleTablistKeyDown}
                  className="grid grid-cols-3 items-center w-full max-w-[440px] p-1.5 rounded-2xl bg-white border border-slate-200 shadow-2xs select-none gap-1"
                >
                  {PLANS_CONFIG.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={activePlanIndex === idx}
                      aria-controls={`tabpanel-${p.id}`}
                      onClick={() => setActivePlanIndex(idx)}
                      className={`flex flex-col items-center justify-center py-2 px-1.5 rounded-xl transition-all cursor-pointer text-center ${
                        activePlanIndex === idx
                          ? 'bg-cobalt text-white shadow-xs'
                          : 'text-slate-600 hover:text-ink hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-heading font-bold text-[11px] sm:text-xs leading-tight whitespace-nowrap">{p.tabLabel}</span>
                      <span className={`text-[10px] sm:text-[11px] leading-tight font-medium mt-0.5 whitespace-nowrap ${
                        activePlanIndex === idx ? 'text-blue-100' : 'text-slate-500'
                      }`}>
                        {p.prices[currency].display}
                      </span>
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
                          <p className="text-[10px] text-slate-400 mt-0.5">{plan.deliveryNote}</p>

                          <div className="mt-3 space-y-1.5 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            <p className="flex items-start gap-1.5">
                              <IconGlobe className="w-3.5 h-3.5 text-cobalt shrink-0 mt-0.5" />
                              <span>{planPriceData.domainNote}</span>
                            </p>
                            <p className="flex items-start gap-1.5">
                              <IconLightning className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{planPriceData.hostingNote}</span>
                            </p>
                            <p className="flex items-start gap-1.5 text-cobalt font-medium">
                              <IconClock className="w-3.5 h-3.5 text-cobalt shrink-0 mt-0.5" />
                              <span>{plan.supportScope}</span>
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
                            : 'bg-white hover:bg-slate-100 border border-slate-300 text-ink'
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
                              <IconStar className="w-3.5 h-3.5 text-amber-300 fill-current" />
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
                  <span>2 Full Revision Rounds Included</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Full Code & Domain Ownership</span>
                </div>
              </div>

              {/* Payment Flow & Guarantee Reassurance */}
              <div className="text-center bg-white p-4 rounded-2xl border border-slate-200 max-w-2xl mx-auto">
                <p className="text-xs text-slate-700 font-semibold mb-1">
                  How Payment Works: 50% Deposit to Start • 50% Upon Final Approval
                </p>
                <p className="text-[11px] text-slate-500">
                  Accepted Methods: <span className="font-semibold text-slate-800">bKash, Nagad, Direct Bank Transfer, Visa / Mastercard</span>. Digital invoice & receipt provided for every order. 100% deposit refund if your live preview is not approved during revision rounds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 5. INTERACTIVE LEAD INQUIRY & PROJECT CALCULATOR FORM           */}
        {/* =============================================================== */}
        <section id="inquiry" className="py-16 sm:py-24 border-t border-slate-200 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs">
                Instant Brief & Quote
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-ink mt-3">
                Start Your Project in 2 Minutes
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Tell us about your business. Get an instant quote calculation and connect directly with our engineering team.
              </p>
            </div>

            <form onSubmit={handleInquirySubmit} suppressHydrationWarning className="bg-surface/50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-card-soft">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    suppressHydrationWarning
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-ink focus:outline-none focus:ring-2 focus:ring-cobalt/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    WhatsApp or Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    placeholder="e.g. 01712-345678"
                    suppressHydrationWarning
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-ink focus:outline-none focus:ring-2 focus:ring-cobalt/40"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Business / Clinic Name & Services
                </label>
                <input
                  type="text"
                  value={inquiryBusiness}
                  onChange={(e) => setInquiryBusiness(e.target.value)}
                  placeholder="e.g. Specialty Dental Care — Teeth whitening, implants, general checkups"
                  suppressHydrationWarning
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-ink focus:outline-none focus:ring-2 focus:ring-cobalt/40"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Package
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PLANS_CONFIG.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setInquiryPlan(p.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        inquiryPlan === p.id
                          ? 'border-cobalt bg-blue-50/60 ring-2 ring-cobalt/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="font-heading font-bold text-xs text-ink">{p.name}</p>
                      <p className="font-heading font-black text-sm text-cobalt mt-0.5">{p.prices[currency].display}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{p.delivery}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Instant Calculation Summary */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total One-Time Investment</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="font-heading font-black text-2xl text-ink">
                      {PLANS_CONFIG.find((p) => p.id === inquiryPlan)?.prices[currency].display}
                    </span>
                    <span className="text-xs text-emerald-600 font-semibold">• 50% deposit to start ({currency === 'BDT' ? '৳' : '$'}
                      {Math.round((PLANS_CONFIG.find((p) => p.id === inquiryPlan)?.prices[currency].raw || 0) / 2).toLocaleString()})
                    </span>
                  </div>
                </div>
                <div className="text-right sm:text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Estimated Live Preview</span>
                  <p className="font-heading font-bold text-xs text-cobalt mt-0.5">
                    {PLANS_CONFIG.find((p) => p.id === inquiryPlan)?.delivery}
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-whatsapp hover:bg-emerald-600 text-white font-heading font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer"
              >
                <IconWhatsApp className="w-5 h-5 fill-current" />
                <span>Submit & Launch WhatsApp Brief</span>
              </button>

              {inquirySubmitted && (
                <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 text-center font-medium">
                  WhatsApp chat initiated! Our engineering team will review your brief within 15 minutes.
                </div>
              )}
            </form>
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
                * Performance based on Google Chrome Lighthouse benchmarks comparing standard cPanel shared Apache/PHP hosting against Cloudflare Global Edge serverless delivery as of November 2026.
              </p>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 7. LEGAL TERMS, DELIVERY SLA & HANDOVER ACCORDION               */}
        {/* =============================================================== */}
        <section id="terms" className="py-16 sm:py-24 border-t border-slate-200 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-heading font-bold uppercase tracking-wider border border-slate-200">
                Buyer Protection & Transparency
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-ink mt-3">
                Terms of Service, Revisions & Guarantees
              </h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: 'When does the 48-hour delivery clock start?',
                  content:
                    'The delivery timeline begins the moment we confirm receipt of your business brief (services list, logo/photos, contact details) and your initial 50% project deposit. If any client materials are delayed, the timer pauses until received to ensure quality is never compromised.',
                },
                {
                  title: 'What does "100% Full Code & Domain Ownership" include?',
                  content:
                    'Unlike traditional agencies that hold your files hostage on their private servers, we hand over full source code repository ownership (Git), deploy your project directly to your free personal Cloudflare account, and configure your domain DNS records. You own every line of code with zero vendor lock-in.',
                },
                {
                  title: 'What counts as a "Revision Round"?',
                  content:
                    'A revision round allows you to request consolidated adjustments to headlines, copy, typography, color palette, image placements, button links, or section spacing. Adding brand new custom pages or custom backend software integrations outside the original package scope will be quoted transparently before proceeding.',
                },
                {
                  title: 'What is the Refund & Cancellation Policy?',
                  content:
                    'We operate under a simple satisfaction guarantee: if after your 2 revision rounds you are genuinely unsatisfied with the private live preview, you can cancel before domain launch and your 50% deposit is 100% refunded. Once final domain launch and code handover occur, final settlement is complete.',
                },
                {
                  title: 'Cloudflare Edge Uptime & Security SLA',
                  content:
                    'Your website is deployed on Cloudflare Anycast edge servers spanning 330+ cities worldwide (including a direct Dhaka node). It features automated TLS 1.3 SSL certificates, enterprise DDoS mitigation, and 99.99% uptime availability backed by Cloudflare’s infrastructure.',
                },
                {
                  title: 'Client Privacy & Data Confidentiality',
                  content:
                    'We never sell, distribute, or share client information or customer inquiries. All contact information, customer leads, and business assets submitted are handled with strict commercial confidentiality.',
                },
              ].map((term, tIdx) => (
                <div key={tIdx} className="rounded-2xl border border-slate-200 bg-surface/30 p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => setOpenTerm(openTerm === tIdx ? null : tIdx)}
                    className="w-full flex items-center justify-between text-left font-heading font-semibold text-xs sm:text-sm text-ink cursor-pointer"
                  >
                    <span>{term.title}</span>
                    <span className="text-cobalt font-bold text-sm">{openTerm === tIdx ? '−' : '+'}</span>
                  </button>
                  {openTerm === tIdx && (
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 pt-2.5">
                      {term.content}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 8. FAQ SECTION                                                  */}
        {/* =============================================================== */}
        <section id="faq" className="py-16 sm:py-24 border-t border-slate-200 bg-surface/30 scroll-mt-20">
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
        {/* 9. CONVERSION CARD ("UNDER BLOCK" MATCHING SPECIFICATION)        */}
        {/* =============================================================== */}
        <section className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl p-8 sm:p-14 text-center text-white bg-gradient-to-b from-[#111C36] via-[#0B1528] to-[#070D1B] border border-blue-900/50 shadow-2xl overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-heading font-semibold text-cyan-300 mb-6 shadow-xs">
                  <IconLightning className="w-3.5 h-3.5 text-amber-400" />
                  <span>Rapid 48-Hour Delivery</span>
                </div>

                <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight max-w-xl mx-auto">
                  Ready to upgrade your business with a blazing-fast website?
                </h2>

                <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Get your site live in 48 hours starting at just {starterPriceDisplay} with zero recurring server bills.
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

        {/* =============================================================== */}
        {/* 10. CONTACT & DIRECT CONSULTATION (100% REMOTE DIGITAL STUDIO)  */}
        {/* =============================================================== */}
        <section id="contact" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <span className="px-3.5 py-1 rounded-full bg-blue-50 text-cobalt text-xs font-heading font-bold uppercase tracking-wider border border-blue-100 shadow-2xs">
                100% Remote Digital Studio
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-ink mt-3">
                Get in Touch with Pace Sites
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                We operate as a fully remote digital agency serving clients across Bangladesh and worldwide. We respond within 15 minutes during operating hours for project briefs, live preview walkthroughs, and technical support.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                <a
                  href={`https://wa.me/${WHATSAPP_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl border border-slate-200 bg-surface/40 hover:border-emerald-500/50 hover:bg-emerald-50/20 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-emerald-600 mb-2">
                      <IconWhatsApp className="w-5 h-5 fill-current" />
                      <span className="font-heading font-bold text-xs uppercase tracking-wider">WhatsApp</span>
                    </div>
                    <p className="font-heading font-bold text-sm text-ink">Instant Chat</p>
                    <p className="text-[11px] text-slate-500 mt-1">Average response &lt; 15 mins</p>
                  </div>
                  <span className="text-xs text-emerald-600 font-semibold mt-4 inline-flex items-center gap-1">
                    Open Chat <IconArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href={`mailto:${EMAIL_CONTACT}`}
                  className="p-5 rounded-2xl border border-slate-200 bg-surface/40 hover:border-cobalt/50 hover:bg-blue-50/20 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-cobalt mb-2">
                      <IconGlobe className="w-5 h-5" />
                      <span className="font-heading font-bold text-xs uppercase tracking-wider">Email</span>
                    </div>
                    <p className="font-heading font-bold text-sm text-ink truncate">{EMAIL_CONTACT}</p>
                    <p className="text-[11px] text-slate-500 mt-1">Direct project inquiries</p>
                  </div>
                  <span className="text-xs text-cobalt font-semibold mt-4 inline-flex items-center gap-1">
                    Send Email <IconArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <div className="p-5 rounded-2xl border border-slate-200 bg-surface/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-slate-700 mb-2">
                      <IconClock className="w-5 h-5" />
                      <span className="font-heading font-bold text-xs uppercase tracking-wider">Operating Hours</span>
                    </div>
                    <p className="font-heading font-bold text-xs text-ink">{SUPPORT_HOURS.split('|')[0]?.trim()}</p>
                    <p className="text-[11px] text-slate-500 mt-1">{SUPPORT_HOURS.split('|')[1]?.trim()}</p>
                  </div>
                  <span className="text-xs text-slate-400 font-medium mt-4">
                    Virtual Meet by Appointment
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* 11. GLOBAL FOOTER (CLEAN MINIMAL, ZERO BRAND KIT LINKS)           */}
      {/* ================================================================= */}
      <footer className="py-12 border-t border-slate-200 bg-white text-xs text-slate-600 text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Logo */}
          <div className="flex justify-center mb-4">
            <a href="#" aria-label="Pace Sites Home">
              <img src="/logo-full.svg" alt="Pace Sites — Home" className="h-7 sm:h-8 w-auto object-contain" />
            </a>
          </div>

          {/* Remote Agency Note */}
          <p className="text-xs text-slate-500 mb-1">
            {LOCATION_NOTE}
          </p>

          <p className="text-[11px] text-slate-400 mb-4 font-normal">
            Pace Sites Digital Agency • All rights reserved © {new Date().getFullYear()}
          </p>

          {/* Verified Contact & Project Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-medium text-slate-700">
            <a
              href="https://github.com/rejoanabir"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors inline-flex items-center gap-1.5 text-slate-800 font-semibold"
            >
              <IconGitHub className="w-3.5 h-3.5 fill-current" />
              <span>GitHub (@rejoanabir)</span>
            </a>
            <a
              href="https://rejoanabir.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cobalt transition-colors inline-flex items-center gap-1 text-slate-600"
            >
              <span>Portfolio (rejoanabir.xyz)</span>
              <IconExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="https://slipdo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cobalt transition-colors inline-flex items-center gap-1 text-slate-600"
            >
              <span>SlipDo SaaS</span>
              <IconExternalLink className="w-3 h-3 text-slate-400" />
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
              <span>WhatsApp Official</span>
            </a>
            <a href="#terms" className="hover:text-cobalt transition-colors text-slate-500">
              Terms &amp; SLA
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
