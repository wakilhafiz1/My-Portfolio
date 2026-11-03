"use client";

import { useState } from "react";
import { Send, CheckCircle2, Shield, ArrowRight } from "lucide-react";
import { person } from "@/lib/data";

export function AuditForm() {
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!website.trim() || (!email.trim() && !phone.trim())) return;

    setLoading(true);
    const message = encodeURIComponent(
      `Hello Wakil, I would like to request a Free Local & Technical SEO Audit for my website.\n\nWebsite: ${website}\nEmail: ${email || "N/A"}\nPhone / WhatsApp: ${phone || "N/A"}\n\nPlease review and share your audit recommendations.`
    );
    const waLink = `https://wa.me/8801791959794?text=${message}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(waLink, "_blank", "noopener,noreferrer");
    }, 500);
  };

  return (
    <div
      id="audit-form"
      className="w-full rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-6 sm:p-8 text-slate-900 dark:text-white shadow-xl shadow-slate-200/50 dark:shadow-none"
    >
      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-2">
        Get Your Free Local SEO Audit
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
        Find out exactly why you&apos;re not ranking locally – and what it will take to fix it. No obligation.
      </p>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 text-center animate-fade-in">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white mb-3">
            <CheckCircle2 className="h-6 w-6 stroke-[2.5]" />
          </div>
          <h4 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 mb-1">
            Audit Request Forwarded!
          </h4>
          <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300/90 mb-4">
            Your details have been sent to Sayed Waqilul Hafiz. We will review your search visibility and deliver your audit breakdown within 24–48 hours.
          </p>
          <a
            href={person.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-xs sm:text-sm font-bold transition-all shadow-md"
          >
            <span>Chat Directly on WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="sr-only">Your Website URL</label>
            <input
              type="text"
              required
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="Your Website URL"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-4 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-600 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
            />
          </div>

          <div>
            <label className="sr-only">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-4 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-600 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
            />
          </div>

          <div>
            <label className="sr-only">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-4 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-600 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white font-bold text-base py-3.5 shadow-md shadow-slate-950/10 dark:shadow-indigo-500/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <span>Generating Ticket...</span>
              ) : (
                <span>Send</span>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-emerald-500" />
              100% Confidential
            </span>
            <span>•</span>
            <span>No Obligation</span>
            <span>•</span>
            <span>Delivered in 24–48 Hours</span>
          </div>
        </form>
      )}
    </div>
  );
}
