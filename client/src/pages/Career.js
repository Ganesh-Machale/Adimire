import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Cpu,
  Users,
  BookOpen,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Check,
  X,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { getCareers, applyForCareer } from '../services/api';

const culturePillars = [
  {
    icon: Cpu,
    title: 'Clean Code Standards',
    desc: 'Work across React, Node.js, TypeScript, MongoDB, and structured peer reviews.',
  },
  {
    icon: Users,
    title: 'Direct Mentorship',
    desc: 'Collaborate side-by-side with senior architects in small, focused product squads.',
  },
  {
    icon: BookOpen,
    title: 'Structured Internships',
    desc: 'Clear training milestones and real code review feedback on live engineering projects.',
  },
  {
    icon: ShieldCheck,
    title: 'Pune Studio + Hybrid',
    desc: 'Based at Navale Icon, Narhe, Pune with collaborative hybrid schedules where applicable.',
  },
];

const Career = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [appForm, setAppForm] = useState({
    name: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    coverLetter: '',
  });
  const [appStatus, setAppStatus] = useState('idle');
  const [appError, setAppError] = useState('');

  useEffect(() => {
    let active = true;
    getCareers()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCareers(data.filter((c) => c.isActive !== false));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const openApplyModal = (job) => {
    setSelectedJob(job);
    setAppStatus('idle');
    setAppError('');
    setAppForm({
      name: '',
      email: '',
      phone: '',
      portfolioUrl: '',
      coverLetter: '',
    });
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setAppError('');
    if (!appForm.name.trim() || !appForm.email.trim()) {
      setAppStatus('error');
      setAppError('Please provide your full name and email address.');
      return;
    }

    setAppStatus('submitting');
    try {
      await applyForCareer({
        ...appForm,
        position: selectedJob?.title || 'General Application',
      });
      setAppStatus('success');
    } catch (err) {
      setAppStatus('error');
      setAppError(err.response?.data?.message || 'Failed to submit application.');
    }
  };

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Briefcase className="w-3.5 h-3.5 text-cyan-300" />
            <span>Careers at Adimire Ent • Narhe, Pune</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Build Clean Software{' '}
            <em className="font-serif italic font-normal text-cyan-300">With Us</em>
          </h1>

          <p className="text-base text-slate-300 leading-relaxed">
            We welcome thoughtful full-time engineers, UI/UX designers, and committed interns eager
            to work directly on real web, mobile, and cloud architectures.
          </p>

          <div>
            <button
              type="button"
              onClick={() => openApplyModal({ title: 'General Engineering / Design Application' })}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs font-semibold transition-colors"
            >
              <span>Submit General / Role Application</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Culture Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {culturePillars.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.title} className="peach-glass-card rounded-3xl h-full p-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-4">
                  <IconComp className="w-5 h-5" />
                </div>
                <h2 className="text-base font-semibold text-white mb-1.5">{item.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Current Openings */}
        <div className="space-y-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wide mb-4 bg-cyan-400/15 border border-cyan-400/30 text-cyan-200">
              <Briefcase className="w-3.5 h-3.5 text-cyan-300" />
              <span>Current Openings</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight text-white">
              Open Roles at{' '}
              <em className="font-serif italic font-normal text-cyan-300">Adimire Ent</em>
            </h2>
            <p className="mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed text-slate-300">
              Inspect qualifications and submit your application directly to{' '}
              <a href="mailto:hrd@adimire.com" className="text-cyan-300 hover:underline">
                hrd@adimire.com
              </a>
              .
            </p>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {loading ? (
              <div className="py-12 text-center text-xs font-mono text-slate-300">
                Loading open positions...
              </div>
            ) : careers.length === 0 ? (
              <div className="peach-glass-card rounded-3xl p-8 sm:p-10 text-center space-y-3">
                <Briefcase className="w-8 h-8 text-cyan-300 mx-auto" />
                <h3 className="text-lg font-semibold text-white">No Listed Openings Right Now</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  We are always looking for talented engineers and designers. Send your resume to{' '}
                  <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-semibold">
                    hrd@adimire.com
                  </a>
                  .
                </p>
              </div>
            ) : (
              careers.map((job) => (
                <div
                  key={job._id || job.title}
                  className="peach-glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
                        {job.department}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/10 border border-white/15 text-slate-200">
                        {job.type}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {job.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-cyan-300" />
                      <span>{job.location}</span>
                    </div>

                    {job.description && (
                      <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                        {job.description}
                      </p>
                    )}

                    {job.requirements && job.requirements.length > 0 && (
                      <ul className="pt-1 space-y-1">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="shrink-0 flex flex-col sm:items-end gap-2">
                    <button
                      type="button"
                      onClick={() => openApplyModal(job)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#0A1628] group-hover:bg-cyan-100 transition-colors"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="peach-glass-card rounded-3xl w-full max-w-lg p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 min-w-[40px] min-h-[40px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {appStatus === 'success' ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">Application Submitted</h3>
                <p className="text-sm text-slate-300">
                  Thank you, <span className="text-white font-semibold">{appForm.name}</span>. Your
                  application for{' '}
                  <span className="text-cyan-300 font-semibold">{selectedJob.title}</span> has been
                  forwarded to <span className="font-mono text-cyan-300">hrd@adimire.com</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#0A1628] text-xs font-semibold hover:bg-cyan-100"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <div className="text-[11px] font-mono text-cyan-300 uppercase">
                    Apply to Adimire Ent
                  </div>
                  <h3 className="text-xl font-semibold text-white mt-0.5">{selectedJob.title}</h3>
                </div>

                {appError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{appError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                    Full Name <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={appForm.name}
                    onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                    placeholder="Your full name"
                    className="peach-input w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                    Email Address <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={appForm.email}
                    onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className="peach-input w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={appForm.phone}
                    onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                    placeholder="+91 90110 50894"
                    className="peach-input w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                    Resume Link / GitHub / Portfolio URL
                  </label>
                  <input
                    type="url"
                    value={appForm.portfolioUrl}
                    onChange={(e) => setAppForm({ ...appForm, portfolioUrl: e.target.value })}
                    placeholder="https://github.com/username"
                    className="peach-input w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                    Cover Note
                  </label>
                  <textarea
                    rows={3}
                    value={appForm.coverLetter}
                    onChange={(e) => setAppForm({ ...appForm, coverLetter: e.target.value })}
                    placeholder="Share projects you have built or why you want to join..."
                    className="peach-input w-full px-4 py-2.5 rounded-xl text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={appStatus === 'submitting'}
                  className="w-full min-h-[44px] py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  {appStatus === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Career;
