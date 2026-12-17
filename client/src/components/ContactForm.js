import React, { useState, useEffect } from 'react';
import { Check, Send, AlertCircle, ShieldCheck, Loader2, Mail } from 'lucide-react';
import { submitContact } from '../services/api';

const serviceOptions = [
  'Web & E-commerce',
  'Applications',
  'AI & Machine Learning',
  'Digital Growth',
  'Creative & Brand',
  'Cloud & Support',
  'SaaS Development',
  'Custom Software',
  'Product Prototype / Consultation',
];

const budgetOptions = [
  'To be discussed',
  'Under $5,000',
  '$5,000 - $15,000',
  '$15,000 - $30,000',
  '$30,000+',
];

const ContactForm = ({ initialService = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialService || 'Web & E-commerce',
    budget: 'To be discussed',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [resultInfo, setResultInfo] = useState(null);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (formData.name.trim().length < 2) {
      setStatus('error');
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (formData.message.trim().length < 10) {
      setStatus('error');
      setErrorMsg('Please describe your project scope or message (at least 10 characters).');
      return;
    }

    setStatus('submitting');
    try {
      const payload = {
        ...formData,
        subject: formData.subject.trim() || `Project Inquiry: ${formData.service}`,
      };
      const res = await submitContact(payload);
      setResultInfo(res);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err.response?.data?.message || 'Failed to submit inquiry. Please try again.'
      );
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setResultInfo(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: initialService || 'Web & E-commerce',
      budget: 'To be discussed',
      subject: '',
      message: '',
    });
  };

  if (status === 'success') {
    const emailSent = resultInfo?.emailResult?.sent;
    const referenceId =
      resultInfo?.referenceId ||
      (resultInfo?.data?._id ? `INQ-${resultInfo.data._id.slice(-6).toUpperCase()}` : 'INQ-SAVED');

    return (
      <div className="peach-glass-card rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 mx-auto flex items-center justify-center mb-5">
          <Check className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          Inquiry Registered in Our Queue
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          Thank you, <span className="font-semibold text-white">{formData.name}</span>.{' '}
          {emailSent ? (
            <>
              Your message has been saved and forwarded directly via Nodemailer to{' '}
              <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-medium hover:underline">
                hrd@adimire.com
              </a>
              .
            </>
          ) : (
            <>
              Your inquiry has been saved to our engineering database. For urgent matters, reach{' '}
              <span className="text-white font-medium">Adimire Head</span> at{' '}
              <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-medium hover:underline">
                hrd@adimire.com
              </a>{' '}
              or <span className="text-white font-medium">+91 90110 50894</span>.
            </>
          )}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 font-mono text-xs text-slate-200">
            Reference ID: <span className="text-cyan-300 font-bold">{referenceId}</span>
          </div>
          <div
            className={`p-3.5 rounded-xl border font-mono text-xs inline-flex items-center gap-2 ${
              emailSent
                ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-300'
                : 'bg-cyan-400/10 border-cyan-400/30 text-cyan-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>
              {emailSent ? 'Delivered to hrd@adimire.com' : 'Saved • HR Target: hrd@adimire.com'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#0A1628] font-semibold text-xs hover:bg-cyan-100 transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="peach-glass-card rounded-3xl p-6 sm:p-9" noValidate>
      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Full Name <span className="text-cyan-300">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Email Address <span className="text-cyan-300">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 90110 50894"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Company / Organization
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Organization name"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Service Required <span className="text-cyan-300">*</span>
          </label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          >
            {!serviceOptions.includes(formData.service) && formData.service && (
              <option className="bg-[#0A1628] text-white" value={formData.service}>
                {formData.service}
              </option>
            )}
            {serviceOptions.map((opt) => (
              <option key={opt} className="bg-[#0A1628] text-white" value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Project Budget
          </label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          >
            {budgetOptions.map((opt) => (
              <option key={opt} className="bg-[#0A1628] text-white" value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-5">
        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
          Subject
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Brief subject for your inquiry"
          className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
        />
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
          Project Description <span className="text-cyan-300">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Outline your technical goals, users, target timeline, and key workflows..."
          className="peach-input w-full px-4 py-3 rounded-xl text-sm transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full min-h-[44px] py-3.5 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending to hrd@adimire.com...</span>
          </>
        ) : (
          <>
            <span>Submit Project Inquiry</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-300">
        <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0" />
        <span>Stored in MongoDB &amp; forwarded directly to hrd@adimire.com via Nodemailer</span>
      </div>
    </form>
  );
};

export default ContactForm;
