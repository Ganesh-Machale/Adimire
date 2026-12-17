import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Check, ArrowRight } from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import { getServices } from '../services/api';
import { fallbackServices, mergeServicesWithFallback } from '../data/servicesData';

const Services = () => {
  const [services, setServices] = useState(fallbackServices);
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];
  const filtered =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Cpu className="w-3.5 h-3.5 text-cyan-300" />
            <span>{services.length} Specialized Engineering Practices</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Full-Lifecycle Software{' '}
            <em className="font-serif italic font-normal text-cyan-300">Engineering</em> &amp;
            Architecture
          </h1>

          <p className="text-base text-slate-300 leading-relaxed">
            Every capability below outlines the deliverables, core engineering practices, and
            technology stack Adimire Ent deploys for client builds.
          </p>
        </div>

        {/* Category Filter Pills + Services Grid */}
        <div className="space-y-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-[#0A1628] shadow-sm'
                    : 'bg-white/10 text-slate-200 border border-white/20 hover:bg-white/15 hover:border-cyan-300/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filtered.map((svc) => (
              <div
                key={svc._id || svc.slug}
                id={svc.slug}
                className="peach-glass-card rounded-3xl h-full p-8 sm:p-9 flex flex-col justify-between group scroll-mt-28"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 p-3 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-[#041122] transition-colors">
                      <ServiceIcon name={svc.icon} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 border border-white/15 text-cyan-200">
                      {svc.category}
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2.5">
                    {svc.title}
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">{svc.description}</p>

                  {svc.features && svc.features.length > 0 && (
                    <div className="space-y-2 mb-6">
                      {svc.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-200">
                          <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {svc.techStack && svc.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {svc.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/10 border border-white/10 text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(svc.title)}`}
                  className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white group-hover:text-cyan-300 min-h-[44px]"
                >
                  <span>Request Proposal for {svc.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Consultation Banner */}
        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-light text-white">
              Need help scoping a multi-disciplinary build?
            </h2>
            <p className="text-sm text-slate-300">
              Share your requirements with our team in Narhe, Pune for a clear technical
              recommendation.
            </p>
          </div>
          <Link
            to="/contact"
            className="min-h-[44px] px-6 py-3.5 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <span>Request Technical Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
