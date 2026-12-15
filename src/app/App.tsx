import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  EXPERIENCE,
  MARQUEE_TECH,
  PROFILE,
  PROJECTS,
  ProjectCaseStudy,
  ProficiencyLevel,
  SERVICES,
  SKILL_GROUPS,
} from '@/data/portfolio';
import { contactSchema } from '@/lib/validation';
import Antigravity from '@/components/hero/Antigravity';
import ElectricLogo from '@/components/hero/ElectricLogo';
import { AtomMark } from '@/components/ui/AtomMark';

type ProjectFilter = 'all' | ProjectCaseStudy['category'];

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Technologies' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

function AegisDiagram() {
  return (
    <svg viewBox="0 0 640 130" className="w-full h-auto" role="img" aria-label="Aegis Trading Intelligence data flow diagram">
      <rect x="8" y="25" width="130" height="72" rx="8" fill="#1F2329" stroke="#B6FF2E" strokeOpacity="0.55" />
      <text x="73" y="55" textAnchor="middle" fill="#F3F4F6" fontSize="11" fontFamily="monospace">XAU/USD &amp; Macro</text>
      <text x="73" y="74" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">Time-aware ingestion</text>
      <path d="M138 61 L168 61" stroke="#B6FF2E" strokeWidth="1.5" />
      <rect x="168" y="25" width="138" height="72" rx="8" fill="#1F2329" stroke="#94A3B8" strokeOpacity="0.4" />
      <text x="237" y="55" textAnchor="middle" fill="#F3F4F6" fontSize="11" fontFamily="monospace">Feature &amp; Regime</text>
      <text x="237" y="74" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">Structure + Volatility</text>
      <path d="M306 61 L336 61" stroke="#B6FF2E" strokeWidth="1.5" />
      <rect x="336" y="25" width="142" height="72" rx="8" fill="#1F2329" stroke="#B6FF2E" strokeOpacity="0.55" />
      <text x="407" y="55" textAnchor="middle" fill="#F3F4F6" fontSize="11" fontFamily="monospace">Quality Gates</text>
      <text x="407" y="74" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">Explicit &quot;No-Trade&quot; filter</text>
      <path d="M478 61 L508 61" stroke="#B6FF2E" strokeWidth="1.5" />
      <rect x="508" y="25" width="124" height="72" rx="8" fill="#1F2329" stroke="#94A3B8" strokeOpacity="0.4" />
      <text x="570" y="55" textAnchor="middle" fill="#F3F4F6" fontSize="11" fontFamily="monospace">Decision Brief</text>
      <text x="570" y="74" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">Auditable logs</text>
    </svg>
  );
}

const LEVEL_CLASS: Record<ProficiencyLevel, string> = {
  'Strong experience': 'border hairline-strong bg-accent-soft text-accent-readable',
  'Hands-on experience': 'border hairline bg-page text-primary',
  Familiarity: 'border hairline bg-alt text-muted',
};

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('jrvw_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });
  const [motionPaused, setMotionPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('');
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [toast, setToast] = useState<string>('');

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('Full-Stack Web Application');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: 'idle' | 'success' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3200);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('jrvw_theme', dark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [dark]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const filteredProjects = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email address copied to clipboard.');
    } catch {
      showToast(PROFILE.email);
    }
  };

  const handleSelectService = (selectedTopic: string) => {
    setTopic(selectedTopic);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => nameInputRef.current?.focus(), 350);
    showToast(`Selected "${selectedTopic}" in the contact form.`);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus({ type: 'idle', text: '' });

    const parsed = contactSchema.safeParse({ name, email, company, topic, message, website });
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Please check all required fields.';
      setFormStatus({ type: 'error', text: firstIssue });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setFormStatus({
          type: 'error',
          text: data.error || `Could not send message. You can email ${PROFILE.email} directly.`,
        });
      } else {
        setFormStatus({
          type: 'success',
          text: 'Message sent! Thank you for reaching out—I will respond shortly.',
        });
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch {
      setFormStatus({
        type: 'error',
        text: `Network error sending message. Please email ${PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-page text-primary transition-colors overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md btn-lime focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b hairline glass-surface transition-colors">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-3 group" aria-label={`${PROFILE.name} Home`}>
            <AtomMark size={36} />
            <span className="hidden sm:inline-block text-sm font-semibold tracking-tight text-primary">
              Jonathan Van Der Westhuizen
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'text-accent-readable bg-accent-soft font-medium'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title="Toggle light or dark mode"
              className="inline-flex items-center justify-center rounded-lg border hairline bg-surface p-2 text-secondary hover:text-primary transition-colors"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg btn-lime px-3.5 py-2 text-xs font-semibold transition-all"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex md:hidden items-center justify-center rounded-lg border hairline bg-surface p-2 text-secondary"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden border-t hairline bg-surface px-4 py-3 space-y-1 flex flex-col text-sm" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-secondary hover:bg-page"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* HERO SECTION */}
        <section id="hero" className="relative min-h-[88vh] flex items-center pt-12 pb-16 overflow-hidden border-b hairline bg-page">
          {!motionPaused && (
            <div className="absolute inset-0 pointer-events-none">
              <Antigravity
                colors={dark ? ['#B6FF2E', '#7ACC14', '#4B5563'] : ['#3F6212', '#65A30D', '#4B5563']}
                count={isMobile ? 650 : 1200}
                magnetRadius={8}
                ringRadius={6.5}
                particleSize={0.85}
                ambient={0.28}
                opacity={dark ? 0.68 : 0.52}
                lightMode={!dark}
                autoAnimate
                interactive
              />
            </div>
          )}

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span className="inline-flex items-center gap-2 rounded-full border hairline bg-surface/90 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-accent-readable">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF2E]" />
                    {PROFILE.eyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border hairline bg-surface/90 px-3 py-1 font-mono text-[11px] text-secondary">
                    <MapPin className="h-3 w-3" />
                    Based in {PROFILE.location}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary leading-[1.12]">
                  {PROFILE.headline}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
                  {PROFILE.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-lg btn-lime px-5 py-2.5 text-sm font-semibold transition-all"
                  >
                    Explore My Work &rarr;
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg border hairline bg-surface px-5 py-2.5 text-sm font-medium text-primary hover:border-[#B6FF2E]/60 transition-colors"
                  >
                    Let&apos;s Discuss a Project
                  </a>
                  <button
                    type="button"
                    onClick={() => setMotionPaused((p) => !p)}
                    className="inline-flex items-center gap-2 rounded-lg border hairline bg-surface px-3.5 py-2.5 font-mono text-xs text-muted hover:text-primary transition-colors"
                  >
                    <span className={`h-2 w-2 rounded-full ${motionPaused ? 'bg-slate-400' : 'bg-[#B6FF2E]'}`} />
                    {motionPaused ? 'Resume Motion' : 'Pause Motion'}
                  </button>
                </div>
              </div>

              {/* Compact ElectricLogo Atom */}
              <div className="lg:col-span-5 h-[200px] sm:h-[235px] w-[200px] sm:w-[235px] mx-auto relative flex items-center justify-center">
                <ElectricLogo
                  src="/jrvw-mark1.svg"
                  color={dark ? '#B6FF2E' : '#3F6212'}
                  glowColor={dark ? '#7ACC14' : '#65A30D'}
                  scale={0.60}
                  intensity={dark ? 0.5 : 0.52}
                  glow={dark ? 0.25 : 0.2}
                  thickness={0.60}
                  strands={3}
                  bend={0.30}
                  crackle={1.40}
                  arcs={1}
                  flicker={motionPaused ? 0 : 0.40}
                  speed={motionPaused ? 0 : 1.8}
                  theme={dark ? 'dark' : 'light'}
                  interactive={!motionPaused}
                />
                <span className="pointer-events-none absolute z-10 font-mono text-sm sm:text-base font-bold tracking-[0.18em] text-accent-readable">
                  JRVW
                </span>
              </div>
            </div>

            {/* 4-column summary strip */}
            <div className="mt-12 border-t hairline pt-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Education</p>
                <p className="mt-1 text-sm font-medium text-primary">BSc CS &middot; NUST (Completed)</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Flagship R&amp;D</p>
                <p className="mt-1 text-sm font-medium text-primary">Aegis Trading Intelligence</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Core Stack</p>
                <p className="mt-1 text-sm font-medium text-primary">React &middot; Flutter &middot; Python</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Data &amp; Cloud</p>
                <p className="mt-1 text-sm font-medium text-primary">PostgreSQL &middot; Docker &middot; BI</p>
              </div>
            </div>
          </div>
        </section>

        {/* CREDIBILITY STRIP / TECHNOLOGY MARQUEE */}
        <section aria-label="Verified Technologies" className="border-b hairline bg-alt py-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              Technologies used across shipped &amp; active systems
            </span>
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
              className="font-mono text-[11px] text-muted hover:text-accent-readable transition-colors"
            >
              {marqueePaused ? 'Resume marquee' : 'Pause marquee'}
            </button>
          </div>
          <div className="marquee-container relative overflow-hidden">
            <div className={`marquee-track flex items-center gap-4 px-4 ${marqueePaused ? 'paused' : ''}`}>
              {MARQUEE_TECH.map((item) => (
                <div
                  key={`m1-${item.name}`}
                  className="inline-flex items-center gap-2 rounded-lg border hairline bg-surface px-3.5 py-2 text-xs text-primary shrink-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF2E]" />
                  <span className="font-medium">{item.name}</span>
                  <span className="font-mono text-[10px] text-muted">{item.tag}</span>
                </div>
              ))}
              {MARQUEE_TECH.map((item) => (
                <div
                  key={`m2-${item.name}`}
                  aria-hidden="true"
                  className="marquee-duplicate inline-flex items-center gap-2 rounded-lg border hairline bg-surface px-3.5 py-2 text-xs text-primary shrink-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF2E]" />
                  <span className="font-medium">{item.name}</span>
                  <span className="font-mono text-[10px] text-muted">{item.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 / ABOUT ME (WITH PORTRAIT) */}
        <section id="about" className="py-20 sm:py-24 border-b hairline bg-page">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">01 / About</p>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                    Engineering systems from architecture to deployment.
                  </h2>
                </div>

                <figure className="relative overflow-hidden rounded-2xl border hairline bg-surface p-2">
                  <div className="relative overflow-hidden rounded-xl aspect-[4/5] bg-alt">
                    <img
                      src="/images/jonathan-portrait.jpg"
                      alt="Portrait of Jonathan R. Van Der Westhuizen"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-2.5 pt-2.5 pb-1 font-mono text-[11px] text-muted">
                    <span>Jonathan R. Van Der Westhuizen</span>
                    <span className="inline-flex items-center gap-1.5 text-accent-readable">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF2E]" />
                      Namibia
                    </span>
                  </figcaption>
                </figure>

                <div className="rounded-xl border hairline bg-surface p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Academic Milestone</p>
                  <p className="mt-1.5 text-sm font-semibold text-primary">{PROFILE.education.degree}</p>
                  <p className="text-sm text-secondary">{PROFILE.education.institution}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent-readable">
                    {PROFILE.education.status}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-secondary leading-relaxed lg:pt-12">
                <p>
                  I&rsquo;ve completed my BSc in Computer Science (Software Development) at NUST and am awaiting formal graduation. My focus sits at the intersection of full-stack web engineering, cross-platform mobile development, data systems, and applied AI.
                </p>
                <p>
                  Across healthcare mobile apps, real-time hospitality platforms, enterprise business intelligence, and experimental market-intelligence research, I&rsquo;ve taken software through requirements, system architecture, API integration, testing, deployment, and documentation.
                </p>

                <div className="pt-4">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">How I Approach Engineering</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border hairline bg-surface p-4">
                      <p className="text-sm font-semibold text-primary">Problem-First Thinking</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">Start with the operational bottleneck and data flow before picking frameworks or adding complexity.</p>
                    </div>
                    <div className="rounded-xl border hairline bg-surface p-4">
                      <p className="text-sm font-semibold text-primary">Maintainable Architecture</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">Apply Clean Architecture, SOLID boundaries, and clear documentation so teams can extend the codebase safely.</p>
                    </div>
                    <div className="rounded-xl border hairline bg-surface p-4">
                      <p className="text-sm font-semibold text-primary">Evidence Over Hype</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">Separate observed data from model interpretation, validate with real tests, and state system maturity honestly.</p>
                    </div>
                    <div className="rounded-xl border hairline bg-surface p-4">
                      <p className="text-sm font-semibold text-primary">End-to-End Ownership</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">Comfortable across frontend UI, backend APIs, database schemas, Dockerised Linux deployments, and QA.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / FEATURED PROJECTS */}
        <section id="projects" className="py-20 sm:py-24 border-b hairline bg-alt">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">02 / Featured Work</p>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                  Selected Systems &amp; Case Studies
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                  Flagship research in trading intelligence alongside deployed full-stack, mobile, and experimental AI platforms.
                </p>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
                {(
                  [
                    ['all', `All (${PROJECTS.length})`],
                    ['ai-trading', 'AI & Trading'],
                    ['fullstack-mobile', 'Full-Stack & Mobile'],
                    ['enterprise-rd', 'R&D'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      filter === key
                        ? 'hairline-strong bg-accent-soft font-medium text-accent-readable'
                        : 'hairline bg-surface text-secondary hover:text-primary'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {filteredProjects.map((p) => {
                const statusBadge = p.isAccentStatus
                  ? 'border hairline-strong bg-accent-soft text-accent-readable'
                  : 'border hairline bg-page text-secondary';

                return (
                  <article
                    key={p.id}
                    className={`${p.featured ? 'md:col-span-2 ' : ''}group relative flex flex-col justify-between rounded-2xl border ${
                      p.featured ? 'hairline-strong' : 'hairline'
                    } bg-surface p-6 sm:p-7 transition-all hover:border-[#B6FF2E]/50`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusBadge}`}>
                          {p.status}
                        </span>
                        <span className="font-mono text-[11px] text-muted">{p.role}</span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-primary group-hover:text-accent-readable transition-colors">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-secondary">{p.tagline}</p>

                      {p.featured && (
                        <div className="mt-5 rounded-xl border hairline bg-[#16191E] p-3">
                          <AegisDiagram />
                        </div>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span key={s} className="rounded-md border hairline bg-page px-2 py-0.5 font-mono text-[11px] text-secondary">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4">
                      <span className="text-xs text-muted">{p.linkNote}</span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(p)}
                        className="inline-flex items-center gap-1.5 rounded-lg btn-lime px-3.5 py-1.5 text-xs font-semibold transition-all"
                      >
                        View Case Study &rarr;
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 / SERVICES */}
        <section id="services" className="py-20 sm:py-24 border-b hairline bg-page">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">03 / Services</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                What I Can Build With Your Team
              </h2>
              <p className="mt-2 text-sm text-muted">
                Select any service below to pre-fill the project enquiry form with your scope.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <article key={s.title} className="flex flex-col justify-between rounded-2xl border hairline bg-surface p-6 transition-colors">
                  <div>
                    <h3 className="text-lg font-semibold text-primary">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">{s.desc}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-muted">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF2E]" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectService(s.topic)}
                    className="mt-6 w-full rounded-lg border hairline bg-page px-3.5 py-2 text-xs font-semibold text-accent-readable hover:border-[#B6FF2E] transition-colors"
                  >
                    Request a project discussion &rarr;
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / SKILLS & TECHNOLOGY STACK */}
        <section id="skills" className="py-20 sm:py-24 border-b hairline bg-alt">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">04 / Technical Stack</p>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                  Skills &amp; Proficiency Tiers
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Categorised honestly by depth of hands-on delivery across production, client, and research projects.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 rounded-md border hairline-strong bg-accent-soft px-2.5 py-1 text-accent-readable">Strong experience</span>
                <span className="inline-flex items-center gap-1.5 rounded-md border hairline bg-surface px-2.5 py-1 text-primary">Hands-on experience</span>
                <span className="inline-flex items-center gap-1.5 rounded-md border hairline bg-page px-2.5 py-1 text-muted">Familiarity</span>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="rounded-2xl border hairline bg-surface p-5">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted">{group.category}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-primary">{item.name}</span>
                        <span className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] ${LEVEL_CLASS[item.level]}`}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / EXPERIENCE & EDUCATION TIMELINE */}
        <section id="experience" className="py-20 sm:py-24 border-b hairline bg-page">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">05 / Experience &amp; Education</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                Verified Delivery &amp; Academic Background
              </h2>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-6">
                {EXPERIENCE.map((exp) => (
                  <article key={exp.company} className="relative rounded-xl border hairline bg-surface p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-primary">{exp.role}</h3>
                      <span className="font-mono text-xs text-accent-readable">{exp.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-secondary">{exp.company}</p>
                    <ul className="mt-4 space-y-2 text-sm text-secondary list-disc pl-5">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-xl border hairline-strong bg-surface p-6 sticky top-24">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">Education</p>
                  <h3 className="mt-3 text-lg font-bold text-primary">{PROFILE.education.degree}</h3>
                  <p className="mt-1 text-sm text-secondary">{PROFILE.education.institution}</p>
                  <div className="mt-4 rounded-lg border hairline-strong bg-accent-soft p-3">
                    <p className="font-mono text-xs font-medium text-accent-readable">{PROFILE.education.status}</p>
                  </div>
                  <div className="mt-5 border-t hairline pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Core Academic Focus</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-secondary">
                      {PROFILE.education.focus.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 / CONTACT SECTION */}
        <section id="contact" className="py-20 sm:py-24 bg-alt">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-accent-readable">06 / Contact</p>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                  Let&rsquo;s Discuss Your Project or Role
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Reach out for software engineering roles, freelance web or mobile builds, BI reporting, or applied AI collaborations.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="rounded-xl border hairline bg-surface p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Email</p>
                      <a href={`mailto:${PROFILE.email}`} className="mt-0.5 block truncate text-sm font-medium text-accent-readable hover:underline">
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 rounded-lg border hairline bg-page px-3 py-1.5 font-mono text-xs text-secondary hover:text-primary transition-colors"
                    >
                      Copy
                    </button>
                  </div>

                  <div className="rounded-xl border hairline bg-surface p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Phone</p>
                    <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="mt-0.5 block text-sm font-medium text-primary hover:text-accent-readable">
                      {PROFILE.phone}
                    </a>
                  </div>

                  <div className="rounded-xl border hairline bg-surface p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">GitHub</p>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-sm font-medium text-primary hover:text-accent-readable"
                      >
                        github.com/{PROFILE.githubHandle}
                      </a>
                    </div>
                    <span className="font-mono text-xs text-muted">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form onSubmit={handleSubmit} noValidate className="rounded-2xl border hairline bg-surface p-6 sm:p-8 space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-hp">Website</label>
                    <input
                      id="website-hp"
                      name="website"
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-secondary">
                        Name <span className="text-accent-readable">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border hairline bg-input px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#B6FF2E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-secondary">
                        Email <span className="text-accent-readable">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border hairline bg-input px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#B6FF2E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-medium text-secondary">
                        Company / Organisation
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        maxLength={120}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="mt-1.5 w-full rounded-lg border hairline bg-input px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#B6FF2E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-medium text-secondary">
                        What are you enquiring about? <span className="text-accent-readable">*</span>
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        required
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border hairline bg-input px-3.5 py-2.5 text-sm text-primary focus:border-[#B6FF2E] focus:outline-none"
                      >
                        <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                        <option value="React Websites & Portfolio">React Websites &amp; Portfolio</option>
                        <option value="Mobile Application (Flutter)">Mobile Application (Flutter)</option>
                        <option value="Data Analytics & BI">Data Analytics &amp; BI</option>
                        <option value="Custom ML & Applied AI">Custom ML &amp; Applied AI</option>
                        <option value="Automation & Systems Integration">Automation &amp; Systems Integration</option>
                        <option value="Software Engineering Role">Software Engineering Role</option>
                        <option value="Collaboration / Other">Collaboration / Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-secondary">
                      Message <span className="text-accent-readable">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      minLength={15}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your project scope, role details, or timeline..."
                      className="mt-1.5 w-full rounded-lg border hairline bg-input px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-[#B6FF2E] focus:outline-none"
                    />
                    <p className="mt-1 text-right font-mono text-[11px] text-muted">{message.length} / 2000</p>
                  </div>

                  {formStatus.type !== 'idle' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-lg border p-3.5 text-sm ${
                        formStatus.type === 'success'
                          ? 'hairline-strong bg-accent-soft text-accent-readable'
                          : 'border-red-500/40 bg-red-500/10 text-red-400'
                      }`}
                    >
                      {formStatus.text}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg btn-lime px-5 py-2.5 text-sm font-semibold transition-all disabled:opacity-60"
                    >
                      {submitting ? 'Sending...' : 'Prepare & Send Enquiry'}
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-xs text-muted hover:text-accent-readable transition-colors"
                    >
                      Or open default email client &rarr;
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t hairline bg-page py-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-muted">
          <div className="flex items-center gap-3">
            <AtomMark size={30} />
            <span>&copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.location}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-primary transition-colors">Email</a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">GitHub</a>
          </div>
        </div>
      </footer>

      {/* PROJECT CASE STUDY MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border hairline-strong bg-surface p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute right-4 top-4 rounded-lg border hairline bg-page p-2 text-muted hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>

            <span
              className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                activeProject.isAccentStatus
                  ? 'border hairline-strong bg-accent-soft text-accent-readable'
                  : 'border hairline bg-page text-secondary'
              }`}
            >
              {activeProject.status}
            </span>
            <h3 id="modal-title" className="mt-3 text-2xl font-bold text-primary">{activeProject.name}</h3>
            <p className="mt-1 font-mono text-xs text-muted">{activeProject.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-secondary">{activeProject.tagline}</p>

            {activeProject.featured && (
              <div className="mt-5 rounded-xl border hairline bg-[#16191E] p-3">
                <AegisDiagram />
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border hairline bg-page p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-readable">Problem / Opportunity</p>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{activeProject.problem}</p>
              </div>
              <div className="rounded-xl border hairline bg-page p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-readable">Solution &amp; Architecture</p>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{activeProject.solution}</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border hairline bg-page p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Verifiable Outcome &amp; Maturity</p>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">{activeProject.outcome}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.map((s) => (
                <span key={s} className="rounded-md border hairline bg-page px-2.5 py-1 font-mono text-xs text-secondary">
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted">{activeProject.linkNote}</p>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div
          className="fixed bottom-5 right-5 z-50 rounded-lg border hairline-strong bg-surface px-4 py-2.5 text-xs font-medium text-primary shadow-lg"
          role="status"
          aria-live="polite"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
