import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, User, Globe, MessageCircle, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { fallbackServices } from '../data/servicesData';

const Footer = () => {
  const whatsappUrl =
    'https://wa.me/919011050894?text=Hi%20Adimire%20team,%20I%20have%20a%20project%20inquiry';

  return (
    <footer className="relative bg-gradient-to-b from-transparent via-[#031322]/75 to-[#020A14]/95 backdrop-blur-md text-slate-100 border-t border-cyan-300/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-flex items-center min-h-[44px]">
              <BrandLogo size="md" theme="dark" />
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
              Adimire Ent is a Pune-based technology studio delivering web platforms, mobile
              applications, cloud architectures, AI automation, and bespoke software systems built
              around business ambition.
            </p>

            <div className="space-y-2.5 text-xs text-slate-200">
              <div className="flex items-center gap-2.5">
                <User className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span>Adimire Head</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <a href="mailto:hrd@adimire.com" className="hover:text-cyan-300 transition-colors">
                  hrd@adimire.com
                </a>
                <span className="text-white/25">•</span>
                <a
                  href="https://www.adimire.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition-colors"
                >
                  www.adimire.com
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <a href="tel:+919011050894" className="hover:text-cyan-300 transition-colors">
                  +91 90110 50894
                </a>
                <span className="text-white/25">•</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-emerald-200 font-medium"
                >
                  WhatsApp
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041
                </span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link to="/services" className="hover:text-white transition-colors font-medium text-white">
                  All Services
                </Link>
              </li>
              {fallbackServices.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services#${svc.slug}`}
                    className="hover:text-cyan-200 transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link to="/" className="hover:text-cyan-200 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-cyan-200 transition-colors">
                  Services Catalog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-200 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/career" className="hover:text-cyan-200 transition-colors">
                  Career &amp; Openings
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Direct Desk
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link to="/contact" className="hover:text-cyan-200 transition-colors">
                  Project Inquiry
                </Link>
              </li>
              <li>
                <a href="mailto:hrd@adimire.com" className="hover:text-cyan-200 transition-colors">
                  Email HR Desk
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-200 transition-colors"
                >
                  WhatsApp Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div>&copy; {new Date().getFullYear()} Adimire Ent. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:hrd@adimire.com"
              aria-label="Email Adimire Ent"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-cyan-300/60 flex items-center justify-center text-slate-200 hover:text-white transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Adimire Ent"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-emerald-400/60 flex items-center justify-center text-emerald-300 hover:text-emerald-200 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="https://www.adimire.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Adimire website"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-cyan-300/60 flex items-center justify-center text-cyan-300 hover:text-white transition-all"
            >
              <Globe className="w-4 h-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white text-[#0A1628] hover:bg-cyan-100 font-semibold transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
