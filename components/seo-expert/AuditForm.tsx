"use client";

import { useState } from "react";
import { Send, CheckCircle2, Shield, Sparkles, ArrowRight } from "lucide-react";
import { person } from "@/lib/data";

export function AuditForm() {
  const [website, setWebsite] = useState("");
  const [contact, setContact] = useState("");
  const [keyword, setKeyword] = useState("");
  const [focus, setFocus] = useState("full");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!website.trim() || !contact.trim()) return;

    setLoading(true);
    // Prepare WhatsApp message or direct contact
    const message = encodeURIComponent(
      `Hello Wakil, I would like to request a Free SEO Audit for my website.\n\nWebsite: ${website}\nContact: ${contact}\nTarget Keyword: ${keyword || "Not specified"}\nAudit Focus: ${focus}\n\nPlease share your audit and recommendations.`
    );
    const waLink = `https://wa.me/8801791959794?text=${message}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(waLink, "_blank", "noopener,noreferrer");
    }, 600);
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-100/50 dark:shadow-none">
      <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
        <Sparkles className="h-4 w-4" />
        <span>Complimentary 30-Point Audit · Zero Obligation</span>
      </div>

      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
        Claim Your Free Website &amp; Local SEO Audit
      </h3>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
        Discover the hidden technical crawl issues, keyword cannibalization, and AI Overview citation gaps preventing your site from ranking at the top. Manually reviewed by Sayed Waqilul Hafiz.
      </p>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 text-center animate-fade-in">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white mb-3">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h4 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 mb-1">
            Audit Request Submitted!
          </h4>
          <p className="text-sm text-emerald-800 dark:text-emerald-300/90 mb-4">
            Your request was forwarded directly to Sayed Waqilul Hafiz. You will receive an in-depth video &amp; PDF audit breakdown within 24–48 hours.
          </p>
          <a
            href={person.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-sm font-semibold transition-all shadow-sm"
          >
            <span>Message Directly on WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Your Website URL <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="e.g. https://yourbusiness.com"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Email or WhatsApp Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="yourname@gmail.com / +8801..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Primary Target Keyword (Optional)
              </label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. best dental clinic in dhaka"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Audit Focus Area
            </label>
            <select
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
            >
              <option value="full">Full Website &amp; Technical SEO Audit (Recommended)</option>
              <option value="local">Local SEO &amp; Google Maps 3-Pack Audit</option>
              <option value="ecommerce">E-Commerce &amp; Product Silo Audit</option>
              <option value="ai-aeo">AI Search, AEO &amp; Google AI Overviews Readiness</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-slate-950 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white font-bold px-6 py-3.5 text-sm sm:text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <span>Generating Audit Ticket...</span>
              ) : (
                <>
                  <span>Get My Free 30-Point SEO Audit</span>
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2">
            <span className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-emerald-500" />
              100% Confidential
            </span>
            <span>•</span>
            <span>No Automated Spam</span>
            <span>•</span>
            <span>Delivered in 24–48 Hours</span>
          </div>
        </form>
      )}
    </div>
  );
}
