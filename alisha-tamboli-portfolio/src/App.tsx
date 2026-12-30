import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUp,
  ArrowUpRight,
  Code2,
  ShoppingBag,
  Smartphone,
  Palette,
  Building2,
  Layers,
  Wrench,
  Sparkles,
  CheckCircle2,
  Zap,
  HeartHandshake,
  GraduationCap,
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Instagram,
  Send,
  Star,
  Terminal,
  Globe,
  Compass,
  AlertCircle,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Transformation', href: '#transformation' },
  { label: 'Services', href: '#services' },
  { label: 'Why Hire Me', href: '#why-hire-me' },
  // { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const CONTACT = {
  email: 'tambolialisha2003@gmail.com',
  phone: '8788078154',
  whatsappUrl: 'https://wa.me/918788078154',
  github: 'https://github.com/alisha-tamboli/',
  linkedin: 'https://www.linkedin.com/in/tamboli-alisha786',
  instagram: 'https://instagram.com/',
};

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'VITE_WEB3FORMS_KEY';

const TechLogos: Record<string, React.ReactNode> = {
  React: (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="#61DAFB" strokeWidth="1.5">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),

Firebase: (
  <svg viewBox="0 0 24 24" className="w-8 h-8">
    <path d="M3.2 17.8L5.5 3.5c.1-.6.8-.8 1.1-.3l2.7 5.1-6.1 9.5Z" fill="#FFA000" />
    <path d="M3.2 17.8l6.1-9.5 3.1 5.8-7.1 6.2c-.9.8-2.3.1-2.1-1.1Z" fill="#F57C00" />
    <path d="M5.3 20.3l7.1-6.2 3.1-3.1 5.3 9.3H5.3Z" fill="#FFCA28" />
    <path d="M20.8 18.8L15.5 9.5l-2.2-6.9c-.2-.6-1-.7-1.3-.1L9.3 8.3l-6.1 9.5 2.1 2.5h13.6c1.5 0 2.6-1.3 1.9-2.5Z" fill="#FFA000" />
  </svg>
),

  JavaScript: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#F7DF1E" />
      <text x="12" y="17" textAnchor="middle" fill="#111111" fontWeight="800" fontSize="10" fontFamily="sans-serif">JS</text>
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#3178C6" />
      <text x="12" y="17" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="10" fontFamily="sans-serif">TS</text>
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
      <path fill="#EF652A" d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" />
      <path fill="#FFF" d="M12 10.5H8.5l-.2-2.2H12V6.1H6.2l.6 6.6H12v-2.2zm0 5.6l-2.4-.7-.2-1.8H7.2l.3 3.5 4.5 1.2v-2.2z" />
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
      <path fill="#33A9DC" d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" />
      <path fill="#FFF" d="M12 10.5H8.5l-.2-2.2H12V6.1H6.2l.2 2.2.2 2.2h5.4v0zm0 5.6l-2.4-.7-.2-1.8H7.2l.3 3.5 4.5 1.2v-2.2z" />
    </svg>
  ),
  SVG: (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="#E8B84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Bootstrap: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <rect width="20" height="20" x="2" y="2" rx="5" fill="#7952B3" />
      <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="13" fontFamily="serif">B</text>
    </svg>
  ),
  Node: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#339933" d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" />
      <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontWeight="700" fontSize="7.5" fontFamily="sans-serif">JS</text>
    </svg>
  ),
  Express: (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#2A2A2A" stroke="#E8B84A" strokeWidth="1.2" />
      <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontWeight="600" fontSize="9" fontFamily="monospace">ex</text>
    </svg>
  ),
};

const SKILLS = [
  { name: 'React.js', category: 'frontend', description: 'Component-driven interactive UIs', icon: TechLogos.React },
  { name: 'Firebase', category: 'frontend', description: 'Utility-first responsive styling', icon: TechLogos.Firebase },
  { name: 'JavaScript', category: 'frontend', description: 'Modern ES6+ application logic', icon: TechLogos.JavaScript },
  { name: 'TypeScript', category: 'frontend', description: 'Type-safe scalable codebases', icon: TechLogos.TypeScript },
  { name: 'HTML5', category: 'frontend', description: 'Semantic, accessible markup', icon: TechLogos.HTML5 },
  { name: 'CSS3', category: 'frontend', description: 'Layouts, grid, flexbox & motion', icon: TechLogos.CSS3 },
  { name: 'SVG', category: 'frontend', description: 'Crisp vector graphics & icons', icon: TechLogos.SVG },
  { name: 'Bootstrap', category: 'frontend', description: 'Rapid responsive prototyping', icon: TechLogos.Bootstrap },
  { name: 'Node.js', category: 'backend', description: 'Server-side JavaScript runtime', icon: TechLogos.Node },
  { name: 'Express.js', category: 'backend', description: 'RESTful API & backend routing', icon: TechLogos.Express },
];

const PROJECTS = [
  {
    id: 'ecommerce',
    category: 'E-Commerce',
    title: 'Modern Online Storefront',
    summary: 'Product catalogue, detailed item views, cart drawer interactions, and responsive storefront UI.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    alt: 'Minimal e-commerce product showcase',
    tags: ['Catalog', 'Product Details', 'Cart UI'],
  },
  {
    id: 'architecture',
    category: 'Architecture',
    title: 'Spatial & Interior Studio',
    summary: 'Editorial project gallery, studio capabilities, and structured client enquiry experience.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Contemporary architectural residence concept',
    tags: ['Gallery', 'Services', 'Enquiry'],
  },
  {
    id: 'beauty-parlour',
    category: 'Beauty Parlour',
    title: 'Salon & Bridal Booking Hub',
    summary: 'Curated treatment menus, lookbook gallery, appointment flow, and direct contact actions.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80',
    alt: 'Beauty salon and styling studio concept',
    tags: ['Services', 'Gallery', 'Booking'],
  },
  {
    id: 'businesses-startups',
    category: 'All Businesses & Startups',
    title: 'Growth & Launch Platform',
    summary: 'Conversion-focused landing architecture for local enterprises, agencies, and early-stage startups.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Modern startup workspace and brand platform',
    tags: ['Startups', 'B2B & Local', 'Lead Capture'],
  },
];

const SERVICES = [
  { title: 'Website Development', description: 'Modern, fast, and maintainable websites tailored to business requirements.', icon: <Globe className="w-6 h-6" /> },
  { title: 'E-commerce Development', description: 'Online stores with clean product catalogues, details, and cart flows.', icon: <ShoppingBag className="w-6 h-6" /> },
  { title: 'Responsive Web Design', description: 'Adaptive layouts built for mobile phones, tablets, laptops, and desktops.', icon: <Smartphone className="w-6 h-6" /> },
  { title: 'UI/UX Design', description: 'Clear visual hierarchy, legible typography, and smooth navigation.', icon: <Palette className="w-6 h-6" /> },
  { title: 'Business Websites', description: 'Professional sites for salons, architecture studios, local firms, and startups.', icon: <Building2 className="w-6 h-6" /> },
  { title: 'Website Maintenance', description: 'Ongoing updates, bug fixes, layout polish, and performance care.', icon: <Wrench className="w-6 h-6" /> },
];

const WHY_HIRE_ITEMS = [
  { title: 'Modern & Clean Designs', description: 'Contemporary layouts that build immediate credibility.', icon: <Sparkles className="w-5 h-5" /> },
  { title: 'Responsive Development', description: 'Mobile-first engineering across every viewport.', icon: <Smartphone className="w-5 h-5" /> },
  { title: 'User-Friendly Interfaces', description: 'Intuitive journeys that guide visitors clearly.', icon: <Compass className="w-5 h-5" /> },
  { title: 'Attention to Detail', description: 'Consistent spacing, alignment, and component polish.', icon: <CheckCircle2 className="w-5 h-5" /> },
  { title: 'Focus on Performance', description: 'Lean assets and smooth motion without bloat.', icon: <Zap className="w-5 h-5" /> },
  { title: 'Client-Focused Approach', description: 'Transparent communication and reliable delivery.', icon: <HeartHandshake className="w-5 h-5" /> },
];


// const SAMPLE_REVIEWS = [
//   {
//     id: 1,
//     name: 'Zaid Shaikh',
//     service: 'E-Commerce Website',
//     quote: 'Really liked the design! Everything looks clean, professional and works smoothly.',
//   },
//   {
//     id: 2,
//     name: 'Sana Ansari',
//     service: 'Beauty Parlour Website',
//     quote: 'Loved how everything turned out! The design is beautiful and easy to use.',
//   },
//   {
//     id: 3,
//     name: 'Imran Khan',
//     service: 'Startup Landing Page',
//     quote: 'Great work! The website looks modern, loads smoothly and is exactly what I wanted.',
//   },
// ];

const SectionHeader = ({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55 }}
    className="text-center max-w-2xl mx-auto mb-14"
  >
    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium tracking-wider uppercase bg-[#1C1C1C] border border-[#E8B84A]/30 text-[#E8B84A] mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-[#E8B84A]" />
      {eyebrow}
    </span>
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">{title}</h2>
    {subtitle && <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">{subtitle}</p>}
  </motion.div>
);

const HeroVisual = () => (
  <div className="relative w-full max-w-[540px] mx-auto aspect-square sm:aspect-[1/0.95] flex items-center justify-center select-none">
    <div
      className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[95px] opacity-20 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #E8B84A 0%, transparent 70%)' }}
    />
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75 }}
      className="relative z-10 w-[92%] rounded-2xl bg-[#161616]/95 border border-[#E8B84A]/25 shadow-2xl overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#121212] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E8B84A]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <span className="text-[11px] font-mono text-[#A1A1AA] flex items-center gap-1.5">
          <Terminal className="w-3 h-3 text-[#E8B84A]" />
          AlishaPortfolio.tsx
        </span>
        <span className="text-[10px] font-mono text-[#E8B84A] bg-[#E8B84A]/10 px-2 py-0.5 rounded">TSX</span>
      </div>
      <div className="p-5 font-mono text-xs leading-relaxed">
        <div><span className="text-[#E8B84A]">const</span> developer = {'{'}</div>
        <div className="pl-4">name: <span className="text-emerald-300">'Alisha Tamboli'</span>,</div>
        <div className="pl-4">role: <span className="text-emerald-300">'Freelance Web Developer'</span>,</div>
        <div className="pl-4">stack: [<span className="text-[#E8B84A]">'React'</span>, <span className="text-[#E8B84A]">'TypeScript'</span>, <span className="text-[#E8B84A]">'Tailwind'</span>],</div>
        <div className="pl-4">focus: <span className="text-sky-300">'Business &amp; Startup Web UI'</span>,</div>
        <div>{'};'}</div>
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#A1A1AA]">
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-400" />Ready to Ship</span>
          <span className="text-[#E8B84A]">Responsive UI</span>
        </div>
      </div>
    </motion.div>

    <motion.div
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className="hidden sm:flex absolute top-3 right-1 z-20 px-3.5 py-2 rounded-xl bg-[#1C1C1C] border border-[#E8B84A]/30 shadow-xl items-center gap-2.5"
    >
      <Smartphone className="w-4 h-4 text-[#E8B84A]" />
      <div>
        <p className="text-[11px] font-semibold text-white">Mobile-First</p>
        <p className="text-[10px] text-[#A1A1AA]">All Viewports</p>
      </div>
    </motion.div>

    <motion.div
      animate={{ y: [0, 7, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="hidden sm:flex absolute bottom-4 left-1 z-20 px-3.5 py-2 rounded-xl bg-[#1C1C1C] border border-white/10 shadow-xl items-center gap-2.5"
    >
      <Code2 className="w-4 h-4 text-[#E8B84A]" />
      <div>
        <p className="text-[11px] font-semibold text-white">Clean TypeScript</p>
        <p className="text-[10px] text-[#A1A1AA]">Reusable Components</p>
      </div>
    </motion.div>
  </div>
);

const TransformationWebsite = ({ modern = false }: { modern?: boolean }) => {
  if (!modern) {
    return (
      <div className="h-full min-h-[360px] bg-[#e8e0d2] text-[#392d25] font-serif p-4">
        <div className="bg-[#6b4934] text-[#f8f0e2] text-center py-2 text-[10px] tracking-[0.18em]">
          LEGACY STOREFRONT CONCEPT • BEFORE
        </div>
        <div className="border-4 border-[#b8a083] bg-[#d2c4ad] p-3 mt-3">
          <div
            className="h-36 bg-cover bg-center border-2 border-white/70"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80')" }}
          />
          <div className="bg-[#f1e8d9] p-3 mt-2 text-center">
            <div className="text-lg font-bold">Crowded Layout &amp; Fixed Grids</div>
            <p className="text-[10px] mt-1">Dense blocks, low contrast CTAs, and outdated mobile spacing.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[360px] bg-[#f7f7fb] text-[#17172b] font-sans p-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="font-black tracking-tight text-base">NOVA<span className="text-violet-600">.</span></div>
        <span className="rounded-full bg-[#17172b] text-white px-3 py-1 text-[10px] font-semibold">Modern UI</span>
      </div>
      <div className="relative mt-3 rounded-xl overflow-hidden min-h-[220px] bg-[#25243c]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111126]/90 via-[#17172b]/55 to-transparent" />
        <div className="relative z-10 p-5 text-white max-w-[80%]">
          <div className="text-[9px] uppercase tracking-[0.2em] text-violet-200">Redesigned Experience</div>
          <div className="text-2xl font-semibold leading-tight mt-2">Clear hierarchy, fast scanning, responsive polish.</div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<'all' | 'frontend' | 'backend'>('all');
  const [transformView, setTransformView] = useState<'split' | 'before' | 'after'>('split');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'error' | 'sent'>('idle');
  const [formError, setFormError] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredSkills =
    skillFilter === 'all' ? SKILLS : SKILLS.filter((s) => s.category === skillFilter);

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus('error');
      setFormError('Please fill in your name, email, and message.');
      return;
    }

    if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setFormStatus('error');
      setFormError('Add VITE_WEB3FORMS_KEY to your environment before submitting.');
      return;
    }

    setFormStatus('submitting');
    setFormError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Project Inquiry from ${formData.name.trim()}`,
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormStatus('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus('error');
        setFormError(data.message || 'Could not send message. Please try again.');
      }
    } catch {
      setFormStatus('error');
      setFormError('Network error. Please try again or reach out on WhatsApp.');
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white selection:bg-[#E8B84A] selection:text-[#111111]">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#E8B84A]/60 via-[#E8B84A] to-[#E8B84A]/60 origin-left z-50"
      />

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#111111]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8B84A]" />
            <span>Alisha Tamboli</span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg bg-[#1C1C1C] border border-white/10 text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#151515] border-b border-white/10 px-4 py-4 space-y-2"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm text-[#D4D4D8] hover:text-[#E8B84A]"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="pt-16 pb-24 lg:pt-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1C1C] border border-[#E8B84A]/30 text-xs text-[#E8B84A]">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Available for Freelance Projects
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
                Hi, I&apos;m <span className="text-[#E8B84A]">Alisha Tamboli</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#D4D4D8] font-medium">Freelance Web Developer</p>
              <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl leading-relaxed">
                I build modern, responsive and user-friendly websites that help businesses establish their online presence and grow digitally.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E8B84A] text-[#111111] font-semibold text-sm hover:bg-[#f0c55d] transition-colors"
                >
                  View My Projects <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1C1C1C] border border-white/15 text-white font-semibold text-sm hover:border-[#E8B84A]/50 transition-colors"
                >
                  Hire Me
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* About */}
        {/* <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/10">
          <SectionHeader eyebrow="About Me" title="Engineering Clear Digital Experiences" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-[#1C1C1C] border border-white/10 space-y-4">
              <h3 className="text-xl font-semibold text-white">Freelance Web Developer</h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
               More Than Just a Developer — A Creative Problem Solver.

                Hi, I'm Alisha! 👋

                I'm a creative web developer and digital designer who loves turning ideas into meaningful digital experiences. From building responsive websites to creating eye-catching designs, I enjoy bringing creativity and technology together.

                I believe great digital work isn't just about how it looks — it's about how it works, feels, and connects with people.

                **My goal?** To turn your ideas into something people remember.

                Let's create something amazing together!

              </p>
            </div>
            <div className="p-7 rounded-2xl bg-[#1C1C1C] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-[#E8B84A] text-sm font-semibold">
                <GraduationCap className="w-5 h-5" /> Education
              </div>
              <p className="text-sm text-white font-medium">B.Sc. Mathematics</p>
              <p className="text-sm text-white font-medium">Master of Computer Applications (MCA)</p>
            </div>
          </div>
        </section> */}
        

{/* About */}
<section
  id="about"
  className="py-14 px-4 sm:px-6 max-w-5xl mx-auto border-t border-white/10"
>
  <SectionHeader
    eyebrow="About Me"
    title="Get to Know Me"
  />

  <div className="grid md:grid-cols-2 gap-4">

    {/* About Card */}
    <div className="p-5 sm:p-6 rounded-xl bg-[#1C1C1C] border border-white/10 hover:border-[#E8B84A]/40 transition-all duration-300 space-y-3">

      <p className="text-xs uppercase tracking-widest text-[#E8B84A] font-semibold">
        Creative Mind. Technical Skills.
      </p>

      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
        More Than a Developer,
        <span className="text-[#E8B84A]"> A Problem Solver.</span>
      </h3>

      <p className="text-sm text-white font-medium">
        Hi, I'm Alisha! ✨
      </p>

      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-6">
        I'm a creative web developer and digital designer who loves
        turning ideas into meaningful digital experiences. I enjoy
        combining creativity and technology to build responsive
        websites and eye-catching designs.
      </p>

      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-6">
        For me, great digital work is not just about looks — it's
        about functionality, simplicity and connection.
      </p>

      <div className="border-l-2 border-[#E8B84A] pl-3 py-1.5">
        <p className="text-[10px] uppercase tracking-widest text-[#E8B84A] font-semibold">
          My Goal
        </p>
        <p className="text-xs sm:text-sm text-white mt-1">
          Turning ideas into digital experiences people remember.
        </p>
      </div>

      <p className="text-xs sm:text-sm text-white font-medium">
        Let's create something{" "}
        <span className="text-[#E8B84A]">amazing together!</span>
      </p>

    </div>

    {/* Education Card */}
    <div className="p-5 sm:p-6 rounded-xl bg-[#1C1C1C] border border-white/10 hover:border-[#E8B84A]/40 transition-all duration-300">

      <div className="flex items-center gap-2 mb-6">
        <GraduationCap className="w-5 h-5 text-[#E8B84A]" />
        <h3 className="text-lg font-semibold text-white">
          Education
        </h3>
      </div>

      <div className="space-y-6">

        <div className="relative pl-5 border-l border-white/15">
          <span className="absolute -left-[4px] top-1 w-2 h-2 rounded-full bg-[#E8B84A]" />
          <p className="text-[10px] text-[#E8B84A] tracking-wider font-semibold mb-1">
            UNDERGRADUATE
          </p>
          <h4 className="text-sm font-semibold text-white">
            B.Sc. Mathematics
          </h4>
        </div>

        <div className="relative pl-5 border-l border-white/15">
          <span className="absolute -left-[4px] top-1 w-2 h-2 rounded-full bg-[#E8B84A]" />
          <p className="text-[10px] text-[#E8B84A] tracking-wider font-semibold mb-1">
            POSTGRADUATE
          </p>
          <h4 className="text-sm font-semibold text-white">
            Master of Computer Applications
          </h4>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Dr. P. A. Inamdar University
          </p>
        </div>

      </div>

    </div>

  </div>
</section>


        {/* Skills */}
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <SectionHeader eyebrow="Technical Stack" title="My Technical Skills" />
          <div className="flex justify-center gap-2 mb-10">
            {(['all', 'frontend', 'backend'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSkillFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-colors ${
                  skillFilter === tab
                    ? 'bg-[#E8B84A] text-[#111111]'
                    : 'bg-[#1C1C1C] text-[#A1A1AA] border border-white/10 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="p-5 rounded-2xl bg-[#1C1C1C] border border-white/10 hover:border-[#E8B84A]/40 transition-colors"
              >
                <div className="mb-3">{skill.icon}</div>
                <h3 className="text-sm font-semibold text-white">{skill.name}</h3>
                <p className="text-xs text-[#A1A1AA] mt-1">{skill.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <SectionHeader
            eyebrow="Website Showcase"
            title="My Projects"
            subtitle="Concept previews across E-Commerce, Architecture, Beauty Parlour, and All Businesses & Startups."
          />
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl bg-[#1C1C1C] border border-white/10 overflow-hidden hover:border-[#E8B84A]/40 transition-colors"
              >
                <div className="h-52 overflow-hidden bg-[#141414]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E8B84A]">
                    {project.category} 
                  </span>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="text-sm text-[#A1A1AA]">{project.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] bg-white/5 border border-white/10 text-[#D4D4D8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Transformation */}
        <section id="transformation" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <SectionHeader eyebrow="UI Modernization" title="Before & After Transformation" />
          <div className="flex justify-center gap-2 mb-8">
            {(['split', 'before', 'after'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setTransformView(mode)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize ${
                  transformView === mode
                    ? 'bg-[#E8B84A] text-[#111111]'
                    : 'bg-[#1C1C1C] text-[#A1A1AA] border border-white/10'
                }`}
              >
                {mode === 'split' ? 'Side-by-Side' : mode}
              </button>
            ))}
          </div>
          <div className={`grid gap-6 ${transformView === 'split' ? 'lg:grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'}`}>
            {(transformView === 'split' || transformView === 'before') && (
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <TransformationWebsite modern={false} />
              </div>
            )}
            {(transformView === 'split' || transformView === 'after') && (
              <div className="rounded-2xl overflow-hidden border border-[#E8B84A]/40">
                <TransformationWebsite modern={true} />
              </div>
            )}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <SectionHeader eyebrow="Capabilities" title="Services I Provide" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="p-6 rounded-2xl bg-[#1C1C1C] border border-white/10 hover:border-[#E8B84A]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E8B84A]/10 text-[#E8B84A] flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="text-sm text-[#A1A1AA] mt-2">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Hire Me */}
        <section id="why-hire-me" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <SectionHeader eyebrow="Value" title="Why Hire Me" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_HIRE_ITEMS.map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-[#1C1C1C] border border-white/10 flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#E8B84A]/10 text-[#E8B84A] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-[#A1A1AA] mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        {/* <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
          <SectionHeader
            eyebrow="Testimonials"
            title="Client Reviews"
            subtitle="Client reviews as they are collected."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {SAMPLE_REVIEWS.map((review) => (
              <div key={review.id} className="p-6 rounded-2xl bg-[#1C1C1C] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-[#E8B84A] mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E8B84A]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#D4D4D8] italic">&ldquo;{review.quote}&rdquo;</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{review.name}</p>
                  <p className="text-xs text-[#E8B84A]">{review.service}</p>
                </div>
              </div>
            ))}
          </div>
        </section> */}

        {/* Contact */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/10">
          <SectionHeader eyebrow="Get In Touch" title="Let's Work Together" />
          <div className="grid lg:grid-cols-12 gap-8">
            <form onSubmit={handleFormSubmit} className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#1C1C1C] border border-white/10 space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-white focus:outline-none focus:border-[#E8B84A]"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-white focus:outline-none focus:border-[#E8B84A]"
              />
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-white focus:outline-none focus:border-[#E8B84A]"
              />
              <textarea
                rows={4}
                placeholder="Tell me about your website project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-white focus:outline-none focus:border-[#E8B84A]"
              />
              {formStatus === 'error' && (
                <p className="text-xs text-red-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> {formError}
                </p>
              )}
              {formStatus === 'sent' && (
                <p className="text-xs text-emerald-400">
                  Message sent! Thank you for reaching out — I will get back to you soon.
                </p>
              )}
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full py-3.5 rounded-xl bg-[#E8B84A] text-[#111111] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#f0c55d] transition-colors disabled:opacity-60"
              >
                {formStatus === 'submitting' ? 'Sending...' : 'Send Message'} <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#1C1C1C] border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Direct Channels</h3>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 p-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-[#D4D4D8] hover:border-[#E8B84A]/50">
                  <Mail className="w-4 h-4 text-[#E8B84A]" /> {CONTACT.email}
                </a>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-[#111111] border border-white/10 text-sm text-[#D4D4D8] hover:border-[#E8B84A]/50">
                  <MessageCircle className="w-4 h-4 text-[#E8B84A]" /> WhatsApp: {CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 rounded-xl bg-[#111111] border border-white/10 hover:border-[#E8B84A]/50">
                  <Linkedin className="w-4 h-4 text-[#E8B84A]" />
                </a>
                <a href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3 rounded-xl bg-[#111111] border border-white/10 hover:border-[#E8B84A]/50">
                  <Github className="w-4 h-4 text-[#E8B84A]" />
                </a>
                <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="p-3 rounded-xl bg-[#111111] border border-white/10 hover:border-[#E8B84A]/50">
                  <Instagram className="w-4 h-4 text-[#E8B84A]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
        <div>
          <span className="text-white font-semibold">Alisha Tamboli</span> — Freelance Web Developer
        </div>
        <div>© {new Date().getFullYear()} Alisha Tamboli. All rights reserved.</div>
      </footer>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#E8B84A] text-[#111111] shadow-lg hover:bg-[#f0c55d]"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}