import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ServiceIcon from './ServiceIcon';
import { fallbackServices } from '../data/servicesData';

const Navbar = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdown(false);
  }, [pathname]);

  const isActive = (path) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);

  const linkClass = (path) =>
    `min-h-[44px] px-3.5 rounded-full text-xs font-medium inline-flex items-center whitespace-nowrap transition-colors ${
      isActive(path)
        ? 'bg-white/15 text-white font-semibold border border-white/25'
        : 'text-slate-200 hover:text-white hover:bg-white/10 border border-transparent'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 sm:py-4 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav
          aria-label="Primary Navigation"
          className={`relative flex items-center justify-between gap-2 rounded-full px-3.5 sm:px-5 py-1.5 transition-all duration-300 ${
            scrolled
              ? 'bg-[#071122]/90 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_-14px_rgba(2,8,23,0.75)]'
              : 'bg-[#071122]/75 backdrop-blur-2xl border border-white/20 shadow-[0_14px_40px_-12px_rgba(2,8,23,0.5)]'
          }`}
        >
          <Link to="/" className="flex items-center shrink-0 min-h-[44px] pr-2" aria-label="Adimire Ent Home">
            <BrandLogo size="md" theme="dark" />
          </Link>

          {/* Desktop Links: Home | Services | Contact Us | Career */}
          <div className="hidden lg:flex items-center gap-1">
            <Link to="/" className={linkClass('/')}>
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <Link
                to="/services"
                className={`gap-1 ${linkClass('/services')}`}
                aria-expanded={servicesDropdown}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdown ? 'rotate-180 text-cyan-300' : ''
                  }`}
                />
              </Link>

              {servicesDropdown && (
                <div className="absolute top-full -left-24 pt-2.5 w-[560px] z-50">
                  <div className="bg-[#071122]/95 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_28px_60px_-12px_rgba(2,8,23,0.9)] border border-white/15">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                        Engineering Practice Areas
                      </span>
                      <Link
                        to="/services"
                        onClick={() => setServicesDropdown(false)}
                        className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {fallbackServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={`/services#${svc.slug}`}
                          onClick={() => setServicesDropdown(false)}
                          className="p-2.5 rounded-2xl hover:bg-white/10 border border-transparent hover:border-cyan-400/25 transition-all flex items-start gap-3 group"
                        >
                          <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-cyan-300 group-hover:text-white group-hover:border-cyan-400/40 shrink-0 transition-colors">
                            <ServiceIcon name={svc.icon} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">
                              {svc.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {svc.category}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/contact" className={linkClass('/contact')}>
              Contact Us
            </Link>

            <Link to="/career" className={linkClass('/career')}>
              Career
            </Link>
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              to="/contact"
              className="min-h-[44px] px-4 rounded-full text-xs font-medium text-white border border-white/30 hover:bg-white/10 hover:border-cyan-300/60 inline-flex items-center whitespace-nowrap transition-all"
            >
              hrd@adimire.com
            </Link>
            <Link
              to="/contact"
              className="min-h-[44px] px-4 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 inline-flex items-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap transition-all"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/contact"
              className="min-h-[44px] px-4 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 inline-flex items-center whitespace-nowrap transition-colors"
            >
              Start
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto">
          <div className="bg-[#071122]/95 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_24px_60px_-12px_rgba(2,8,23,0.9)] border border-white/15 space-y-4">
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Career', href: '/career' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-2xl font-medium flex items-center transition-colors ${
                    isActive(item.href)
                      ? 'bg-cyan-400/15 text-cyan-200 border border-cyan-400/35'
                      : 'bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
