"use client";

import { useState, useEffect } from "react";
import { Code2, Save, CheckCircle2, AlertTriangle, HelpCircle, ExternalLink } from "lucide-react";

export default function AdminSnippetsPage() {
  const [googleVerification, setGoogleVerification] = useState("");
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState("");
  const [headerScripts, setHeaderScripts] = useState("");
  const [footerScripts, setFooterScripts] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchSnippets();
  }, []);

  const fetchSnippets = async () => {
    try {
      const res = await fetch("/api/admin/snippets");
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const data = await res.json();
      if (data.snippets) {
        setGoogleVerification(data.snippets.googleVerification || "");
        setGoogleAnalyticsId(data.snippets.googleAnalyticsId || "");
        setHeaderScripts(data.snippets.headerScripts || "");
        setFooterScripts(data.snippets.footerScripts || "");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    // Clean up googleVerification if user pasted entire <meta> tag
    let cleanVerification = googleVerification.trim();
    const metaMatch = cleanVerification.match(/content=["']([^"']+)["']/);
    if (metaMatch) {
      cleanVerification = metaMatch[1];
    }

    try {
      const res = await fetch("/api/admin/snippets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          googleVerification: cleanVerification,
          googleAnalyticsId: googleAnalyticsId.trim(),
          headerScripts,
          footerScripts,
        }),
      });

      if (!res.ok) throw new Error("Failed to save snippet settings.");

      setGoogleVerification(cleanVerification);
      setMessage({ type: "success", text: "Site verification and code snippets saved successfully!" });
    } catch (err: unknown) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Failed to save." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-16">
        <p className="text-sm font-semibold text-slate-500">Loading code snippets...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Code2 className="text-indigo-600" size={24} />
          <span>Google Search Console &amp; Code Snippets</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Add Google site ownership verification, Google Analytics 4, and custom header/footer tracking codes without touching code.
        </p>
      </div>

      {message && (
        <div
          className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          {message.type === "success" ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Google Search Console Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                Google Search Console Verification
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Verify site ownership in Google Search Console to monitor keyword rankings and crawling.
              </p>
            </div>
            <a
              href="https://search.google.com/search-console"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 shrink-0"
            >
              <span>Search Console</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div>
            <label htmlFor="gscCode" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Google Site Verification Code / Meta Tag
            </label>
            <input
              id="gscCode"
              type="text"
              value={googleVerification}
              onChange={(e) => setGoogleVerification(e.target.value)}
              placeholder='Paste verification code or <meta name="google-site-verification" content="..." />'
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 font-mono focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
            <div className="mt-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 leading-relaxed border border-slate-200/60 flex items-start gap-2">
              <HelpCircle size={15} className="text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <strong>How to get this code:</strong> In Google Search Console, go to <em>Settings &gt; Ownership verification &gt; HTML tag</em>. Copy either the whole <code>&lt;meta&gt;</code> tag or just the verification string inside <code>content=&quot;...&quot;</code> and paste it here.
              </div>
            </div>
          </div>
        </div>

        {/* Google Analytics 4 Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                Google Analytics 4 (GA4)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track visitor traffic, pageviews, and user engagement metrics.
              </p>
            </div>
            <a
              href="https://analytics.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold flex items-center gap-1 shrink-0"
            >
              <span>Analytics</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div>
            <label htmlFor="ga4Id" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Measurement ID (G-XXXXXXXXXX)
            </label>
            <input
              id="ga4Id"
              type="text"
              value={googleAnalyticsId}
              onChange={(e) => setGoogleAnalyticsId(e.target.value)}
              placeholder="e.g. G-ABC123XYZ4"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 font-mono focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all max-w-sm"
            />
          </div>
        </div>

        {/* Custom Header Code */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Custom Header Scripts (&lt;head&gt;)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Any custom scripts or tags to insert in the <code>&lt;head&gt;</code> (e.g. Microsoft Clarity, Pinterest tag, custom fonts).
            </p>
          </div>

          <div>
            <textarea
              rows={4}
              value={headerScripts}
              onChange={(e) => setHeaderScripts(e.target.value)}
              placeholder="<!-- Paste custom header code or scripts here -->"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all bg-slate-50"
            />
          </div>
        </div>

        {/* Custom Footer Code */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Custom Footer Scripts (&lt;body&gt;)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Any tracking pixels, live chat widgets, or scripts to insert right before the closing <code>&lt;/body&gt;</code> tag.
            </p>
          </div>

          <div>
            <textarea
              rows={4}
              value={footerScripts}
              onChange={(e) => setFooterScripts(e.target.value)}
              placeholder="<!-- Paste custom footer code or scripts here -->"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all bg-slate-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-7 py-3 text-sm font-semibold shadow-md transition-all disabled:opacity-50"
        >
          <Save size={16} />
          <span>{saving ? "Saving Snippets..." : "Save Code Snippets"}</span>
        </button>
      </form>
    </div>
  );
}
