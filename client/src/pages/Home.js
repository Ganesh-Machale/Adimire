import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  Layers,
  Building2,
  Check,
} from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import { getServices } from '../services/api';
import { fallbackServices, mergeServicesWithFallback } from '../data/servicesData';

const processSteps = [
  {
    step: '01',
    title: 'Discuss',
    subtitle: 'Requirement Discovery & System Mapping',
    desc: 'Direct technical sessions with our Pune engineering architects to align user workflows, API boundaries, role permissions, and delivery milestones.',
  },
  {
    step: '02',
    title: 'Prototype',
    subtitle: 'Interactive Blueprints & Data Contracts',
    desc: 'Rapid reference prototypes validated against real relational & document schemas and typed React interfaces before heavy implementation begins.',
  },
  {
    step: '03',
    title: 'Build & Launch',
    subtitle: 'Production Delivery & Full Code Ownership',
    desc: 'Resilient web, mobile, AI, and cloud platforms engineered in clean code with server-enforced RBAC security and full IP ownership.',
  },
];

const lifecyclePhases = [
  {
    step: '01',
    title: 'Discovery & Data Modeling',
    badge: 'Phase 01 • Foundation',
    desc: 'We audit operational constraints, define clean database schemas (MongoDB / PostgreSQL), and establish role boundaries before writing UI code.',
  },
  {
    step: '02',
    title: 'Server-Enforced Security & APIs',
    badge: 'Phase 02 • Security Core',
    desc: 'Every endpoint is validated server-side with strict schema validation, rate limiting, Nodemailer alerts, and clean role permissions.',
  },
  {
    step: '03',
    title: 'Interactive UI & Frontend Craft',
    badge: 'Phase 03 • Experience',
    desc: 'Responsive interfaces, smooth WebGL motion choreography, and accessible layout clarity engineered across mobile and desktop viewports.',
  },
  {
    step: '04',
    title: 'Continuous CI/CD & Full Ownership',
    badge: 'Phase 04 • Production',
    desc: 'Clean Git workflows, automated build verification, and documented client ownership of source code and deployment architecture.',
  },
];

const softwareSuites = [
  {
    name: 'Real Estate Platform',
    status: 'Prototype',
    category: 'PropTech',
    tagline: 'Property listings, agent portals, lead CRM & scheduled site visits.',
  },
  {
    name: 'Farmer Connect',
    status: 'Active',
    category: 'AgriTech',
    tagline: 'Farmer & crop profiles, buyer enquiries, orders & logistics tracking.',
  },
  {
    name: 'Hospital Management',
    status: 'Prototype',
    category: 'HealthTech',
    tagline: 'Patient registration, doctor schedules, OPD/IPD, billing & pharmacy.',
  },
  {
    name: 'Restaurant POS & ERP',
    status: 'In Development',
    category: 'Hospitality',
    tagline: 'Table orders, KOT kitchen tickets, GST billing, inventory & reporting.',
  },
];

const getStatusBadgeClass = (status) => {
  const s = status.toLowerCase();
  if (s.includes('active')) return 'bg-emerald-400/15 text-emerald-200 border-emerald-400/35';
  if (s.includes('development')) return 'bg-amber-400/15 text-amber-200 border-amber-400/35';
  return 'bg-cyan-400/15 text-cyan-200 border-cyan-400/35';
};

const Home = () => {
  const [services, setServices] = useState(fallbackServices);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    let active = true;
    getServices()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setServices(mergeServicesWithFallback(data));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const currentPhase = lifecyclePhases[activePhase];

  return (
    <div className="relative">
      {/* 1. Pastel Dreamscape Hero */}
      <section className="relative -mt-24 sm:-mt-28 pt-28 sm:pt-36 pb-16 sm:pb-24 min-h-[88vh] flex flex-col justify-between overflow-hidden">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col justify-between gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4 sm:pt-8">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/65 backdrop-blur-md border border-[#0A1628]/15 text-[#0A1628] text-xs font-mono font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Adimire Ent • Narhe, Pune</span>
              </div>

              <h1 className="text-[clamp(2.5rem,5.4vw,4.6rem)] font-light tracking-[-0.025em] text-[#0A1628] leading-[1.06]">
                Transforming Ideas Into{' '}
                <em className="font-serif italic font-normal text-[#1E3A8A]">Intelligent</em>{' '}
                Digital Solutions.
              </h1>

              <p className="text-base sm:text-lg text-[#1E293B] font-normal leading-relaxed max-w-xl">
                We architect modern web platforms, mobile applications, grounded AI workflows, and
                resilient cloud software built for clarity and full ownership.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#0A1628] hover:bg-[#0A1628] hover:text-white shadow-[0_14px_34px_-8px_rgba(10,22,40,0.28)] transition-all"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white/45 hover:bg-white/75 text-[#0A1628] border border-[#0A1628]/35 backdrop-blur-md transition-all"
                >
                  <span>Explore {services.length} Services</span>
                </Link>
              </div>
            </div>

            <a
              href="#process"
              className="peach-glass-hero self-start lg:self-end rounded-3xl px-5 py-4 text-[#0A1628] inline-flex items-center gap-4 group hover:bg-white/75 transition-all min-h-[44px]"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-semibold tracking-tight flex items-center gap-1.5">
                  <span>Scroll down &amp; dive in</span>
                </div>
                <div className="text-[11px] font-mono text-[#334155]">
                  {services.length} engineering practices
                </div>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#0A1628] text-white flex items-center justify-center shrink-0 group-hover:translate-y-0.5 transition-transform">
                <ArrowDown className="w-4 h-4" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl pt-2">
            {[
              { title: 'Full Ownership', desc: 'Client-owned code & IP' },
              { title: 'RBAC + Security', desc: 'Server-enforced validation' },
              { title: 'Direct Architects', desc: 'Transparent milestones' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/55 backdrop-blur-md border border-white/75 px-4 py-3 text-[#0A1628]"
              >
                <div className="text-xs sm:text-sm font-semibold">{item.title}</div>
                <div className="text-[11px] text-[#334155] mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Engineering Process */}
      <section id="process" className="py-20 sm:py-24 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Engineering Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              Three stages from concept to{' '}
              <em className="font-serif italic font-normal text-cyan-300">resilient</em> delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="peach-glass-card rounded-3xl p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl sm:text-4xl font-light font-mono text-cyan-300/90">
                      {p.step}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
                      Phase {p.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                    <div className="text-xs font-mono text-cyan-300 mt-1">{p.subtitle}</div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Showcase (Required on BOTH Home & Services pages) */}
      <section className="py-16 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                Dedicated engineering practices across the{' '}
                <em className="font-serif italic font-normal text-cyan-300">modern</em> stack
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Explore our core IT services delivered for startups, SMEs, and multi-industry
                enterprises—available in full detail on our Services page.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/25 text-xs font-semibold text-white hover:bg-white/10 shrink-0"
            >
              <span>All {services.length} Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 lg:pb-10">
            {services.map((svc, idx) => (
              <Link
                key={svc._id || svc.slug}
                to={`/services#${svc.slug}`}
                className={`peach-glass-card rounded-3xl h-full p-6 flex flex-col justify-between group ${
                  idx % 2 === 1 ? 'lg:translate-y-8' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-[#041122] transition-colors">
                      <ServiceIcon name={svc.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-200 px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                      SERVICE
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mb-1.5">{svc.category}</div>
                  <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white group-hover:text-cyan-300 min-h-[44px]">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Marquee Ribbon */}
      <div className="marquee-container relative w-full overflow-hidden py-6 border-y border-cyan-400/15 bg-[#040B18]/45 backdrop-blur-md">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#050C1B] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#050C1B] to-transparent z-10" />
        <div className="marquee-track items-center gap-4 px-4">
          {services.map((svc) => (
            <Link
              key={`primary-${svc.slug}`}
              to={`/services#${svc.slug}`}
              className="inline-flex items-center gap-3 min-h-[44px] px-5 py-2.5 rounded-full bg-[#071428]/85 border border-cyan-400/35 text-sm font-medium text-slate-100 hover:text-white hover:border-cyan-300/80 shadow-[0_0_24px_-8px_rgba(56,189,248,0.45)] transition-all shrink-0 group"
            >
              <ServiceIcon name={svc.icon} className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="whitespace-nowrap">{svc.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          ))}
          <div className="hidden motion-safe:flex items-center gap-4 shrink-0" aria-hidden="true">
            {services.map((svc) => (
              <Link
                key={`dup-${svc.slug}`}
                to={`/services#${svc.slug}`}
                tabIndex={-1}
                className="inline-flex items-center gap-3 min-h-[44px] px-5 py-2.5 rounded-full bg-[#071428]/85 border border-cyan-400/35 text-sm font-medium text-slate-100 hover:text-white hover:border-cyan-300/80 shadow-[0_0_24px_-8px_rgba(56,189,248,0.45)] transition-all shrink-0 group"
              >
                <ServiceIcon name={svc.icon} className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="whitespace-nowrap">{svc.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300/80" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Cross-Platform Engineering */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Cross-Platform Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight leading-tight">
                Synchronized web &amp; mobile experiences connected in{' '}
                <em className="font-serif italic font-normal text-cyan-300">real time</em>.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every platform we ship unifies responsive React web dashboards with native mobile
                companions over a clean REST API layer and role-isolated database.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  {
                    icon: Cpu,
                    title: 'MERN + Modern Stack',
                    desc: 'React, Node.js, Express & MongoDB',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Server-Enforced Security',
                    desc: 'Validation, CORS & Nodemailer alerts',
                  },
                  {
                    icon: Layers,
                    title: 'Modular Monolith Core',
                    desc: 'Clean schemas without bloat',
                  },
                  {
                    icon: Building2,
                    title: 'Pune Engineering Studio',
                    desc: 'Direct architect communication',
                  },
                ].map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="peach-glass rounded-2xl p-4 flex items-start gap-3"
                    >
                      <IconComp className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-semibold text-white">{item.title}</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_-14px_rgba(2,8,23,0.85)]">
                <img
                  src="/images/modern-architecture.webp"
                  alt="Adimire Software Architecture"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Vision & Execution Lifecycle + Industry Suites */}
      <section className="py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="peach-glass-card rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-300">
                  Vision &amp; Execution Lifecycle
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
                  How Adimire Translates Strategy into{' '}
                  <em className="font-serif italic font-normal text-cyan-300">Production</em>{' '}
                  Systems
                </h2>
                <div className="space-y-2.5 pt-2">
                  {lifecyclePhases.map((phase, idx) => {
                    const active = idx === activePhase;
                    return (
                      <button
                        key={phase.step}
                        type="button"
                        onClick={() => setActivePhase(idx)}
                        className={`w-full min-h-[44px] text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                          active
                            ? 'bg-cyan-400/15 text-white border-cyan-300/60 shadow-[0_12px_30px_-10px_rgba(56,189,248,0.3)]'
                            : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10 hover:border-cyan-400/40'
                        }`}
                      >
                        <div>
                          <div
                            className={`text-[10px] font-mono uppercase font-semibold ${
                              active ? 'text-cyan-200' : 'text-cyan-300'
                            }`}
                          >
                            {phase.badge}
                          </div>
                          <div className="text-sm font-semibold mt-0.5">{phase.title}</div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            active ? 'text-cyan-300' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#040D1E]/90 border border-cyan-400/25 text-white p-8 space-y-3 shadow-inner">
                <div className="text-xs font-mono text-cyan-300">{currentPhase.badge}</div>
                <h3 className="text-xl font-semibold text-white">{currentPhase.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{currentPhase.desc}</p>
              </div>
            </div>
          </div>

          {/* Software Suites Preview (from PPT) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Solutions Division
                </span>
                <h2 className="text-2xl sm:text-4xl font-light text-white mt-1.5">
                  Industry Software{' '}
                  <em className="font-serif italic font-normal text-cyan-300">Prototypes</em>{' '}
                  &amp; Accelerators
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 min-h-[44px]"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-xs font-mono text-slate-300 mb-8 pb-4 border-b border-white/10">
              Classification Legend: <span className="text-emerald-300">Active</span> (production
              module) • <span className="text-cyan-300">Prototype</span> (reference build) •{' '}
              <span className="text-amber-300">In Development</span> (active R&amp;D)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {softwareSuites.map((suite) => (
                <Link
                  key={suite.name}
                  to="/contact"
                  className="peach-glass-card h-full p-6 rounded-3xl group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border font-semibold ${getStatusBadgeClass(
                          suite.status
                        )}`}
                      >
                        {suite.status}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{suite.category}</span>
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 mb-1.5">
                      {suite.name}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{suite.tagline}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/10 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1 min-h-[44px]">
                    <span>Request Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Underwater Consultation CTA */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8 sm:py-16 space-y-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-mono text-cyan-200">
            <Check className="w-4 h-4 text-cyan-300" />
            <span>Direct Technical Consultation</span>
          </div>

          <h2 className="text-[clamp(2.2rem,4.6vw,4rem)] font-light text-white leading-[1.08] tracking-tight">
            Ready to build a clean,{' '}
            <em className="font-serif italic font-normal text-cyan-300">scalable</em> software
            platform?
          </h2>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Share your requirements with our Pune engineering team — your inquiry goes straight to
            our HR &amp; Solutions desk at{' '}
            <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-medium hover:underline">
              hrd@adimire.com
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 shadow-[0_14px_34px_-8px_rgba(2,8,23,0.65)] transition-all"
            >
              <span>Start an Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/career"
              className="inline-flex items-center gap-2 min-h-[44px] px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all"
            >
              Explore Careers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
