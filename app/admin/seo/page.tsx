"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Save,
  Globe,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface PageSeo {
  title: string;
  description: string;
  focusKeyword?: string;
  canonical?: string;
  robots?: string;
  ogImage?: string;
}

const PAGES = [
  { key: "home", label: "Home Page", path: "/" },
  { key: "services", label: "Services Page", path: "/services" },
  { key: "tools", label: "Free Tools Page", path: "/tools" },
  { key: "experience", label: "Experience Page", path: "/experience" },
  { key: "about", label: "About Page", path: "/about" },
  { key: "contact", label: "Contact Page", path: "/contact" },
];

function AdminSeoContent() {
  const searchParams = useSearchParams();
  const initialPage = searchParams.get("page") || "home";

  const [selectedPage, setSelectedPage] = useState(initialPage);
  const [allSeo, setAllSeo] = useState<Record<string, PageSeo>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Form states for current selected page
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");
  const [canonical, setCanonical] = useState("");
  const [robots, setRobots] = useState("index, follow");
  const [ogImage, setOgImage] = useState("");

  // Preview tab: desktop vs mobile
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    fetchSeoData();
  }, []);

  useEffect(() => {
    if (allSeo[selectedPage]) {
      const p = allSeo[selectedPage];
      setTitle(p.title || "");
      setDescription(p.description || "");
      setFocusKeyword(p.focusKeyword || "");
      setCanonical(p.canonical || "");
      setRobots(p.robots || "index, follow");
      setOgImage(p.ogImage || "");
    }
  }, [selectedPage, allSeo]);

  const fetchSeoData = async () => {
    try {
      const res = await fetch("/api/admin/seo");
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const data = await res.json();
      if (data.seo) {
        setAllSeo(data.seo);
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

    const updatedSeo: PageSeo = {
      title,
      description,
      focusKeyword,
      canonical,
      robots,
      ogImage,
    };

    try {
      const res = await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageKey: selectedPage, seo: updatedSeo }),
      });

      if (!res.ok) throw new Error("Failed to save SEO settings.");

      setAllSeo((prev) => ({
        ...prev,
        [selectedPage]: updatedSeo,
      }));

      setMessage({ type: "success", text: `On-Page SEO for "${PAGES.find((p) => p.key === selectedPage)?.label}" saved successfully!` });
    } catch (err: unknown) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Failed to save." });
    } finally {
      setSaving(false);
    }
  };

  // SEO Score calculation (Rank Math style)
  const calculateScore = () => {
    let score = 0;
    const kw = focusKeyword.trim().toLowerCase();

    // 1. Focus keyword present
    if (kw) score += 15;

    // 2. Keyword in title
    if (kw && title.toLowerCase().includes(kw)) score += 20;

    // 3. Title length (40 - 60 chars)
    if (title.length >= 35 && title.length <= 65) score += 20;
    else if (title.length > 20 && title.length < 80) score += 10;

    // 4. Keyword in description
    if (kw && description.toLowerCase().includes(kw)) score += 20;

    // 5. Description length (120 - 160 chars)
    if (description.length >= 110 && description.length <= 165) score += 15;
    else if (description.length > 60 && description.length < 200) score += 8;

    // 6. Canonical present
    if (canonical.trim().startsWith("http")) score += 5;

    // 7. Robots is indexable
    if (robots.includes("index")) score += 5;

    return Math.min(100, score);
  };

  const score = calculateScore();
  const kw = focusKeyword.trim().toLowerCase();

  const titleLengthStatus = () => {
    if (title.length === 0) return { color: "text-slate-400", label: "Empty" };
    if (title.length >= 35 && title.length <= 65) return { color: "text-emerald-600 font-semibold", label: "Great length" };
    if (title.length > 65) return { color: "text-amber-600 font-semibold", label: "Too long (truncation risk)" };
    return { color: "text-amber-600", label: "Short" };
  };

  const descLengthStatus = () => {
    if (description.length === 0) return { color: "text-slate-400", label: "Empty" };
    if (description.length >= 110 && description.length <= 165) return { color: "text-emerald-600 font-semibold", label: "Optimal length" };
    if (description.length > 165) return { color: "text-amber-600 font-semibold", label: "Too long (may truncate)" };
    return { color: "text-amber-600", label: "Short" };
  };

  const activePageObj = PAGES.find((p) => p.key === selectedPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-16">
        <p className="text-sm font-semibold text-slate-500">Loading On-Page SEO settings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Search className="text-indigo-600" size={24} />
            <span>On-Page SEO Manager</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Wordpress &amp; Rank Math style page-by-page metadata, Google SERP preview, and optimization checklist.
          </p>
        </div>

        {activePageObj && (
          <a
            href={activePageObj.path}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-xl border border-indigo-200 transition-colors shrink-0"
          >
            <span>View Live Page</span>
            <ExternalLink size={13} />
          </a>
        )}
      </div>

      {/* Page Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200">
        {PAGES.map((p) => (
          <button
            key={p.key}
            onClick={() => {
              setSelectedPage(p.key);
              setMessage(null);
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedPage === p.key
                ? "bg-slate-950 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-950 hover:bg-white"
            }`}
          >
            {p.label}
          </button>
        ))}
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

      {/* Main Grid: Left Editor + Right SEO Score & Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form: 7 cols */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
          <form onSubmit={handleSave} className="space-y-5">
            {/* Focus Keyword */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="focusKeyword" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Focus Keyword
                </label>
                <span className="text-[11px] text-slate-400">Primary search query</span>
              </div>
              <input
                id="focusKeyword"
                type="text"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                placeholder="e.g. SEO expert in Dhaka"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all font-medium"
              />
            </div>

            {/* SEO Title */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="seoTitle" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  SEO Title
                </label>
                <span className={`text-[11px] ${titleLengthStatus().color}`}>
                  {title.length} chars ({titleLengthStatus().label})
                </span>
              </div>
              <input
                id="seoTitle"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Page Title — Brand"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Meta Description */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="seoDesc" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Meta Description
                </label>
                <span className={`text-[11px] ${descLengthStatus().color}`}>
                  {description.length} chars ({descLengthStatus().label})
                </span>
              </div>
              <textarea
                id="seoDesc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="A compelling, search-intent matching meta description with primary keywords..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Canonical URL */}
            <div>
              <label htmlFor="canonicalUrl" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Canonical URL
              </label>
              <input
                id="canonicalUrl"
                type="url"
                value={canonical}
                onChange={(e) => setCanonical(e.target.value)}
                placeholder="https://www.wakilhafiz.com/..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Robots & OG Image row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="robotsTag" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Robots Meta Tag
                </label>
                <select
                  id="robotsTag"
                  value={robots}
                  onChange={(e) => setRobots(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all bg-white"
                >
                  <option value="index, follow">index, follow (Recommended)</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="index, nofollow">index, nofollow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
              </div>

              <div>
                <label htmlFor="ogImage" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Social Preview (OG Image)
                </label>
                <input
                  id="ogImage"
                  type="text"
                  value={ogImage}
                  onChange={(e) => setOgImage(e.target.value)}
                  placeholder="https://www.wakilhafiz.com/opengraph-image"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-6 py-3 text-sm font-semibold shadow-md transition-all disabled:opacity-50"
            >
              <Save size={16} />
              <span>{saving ? "Saving Changes..." : "Save On-Page SEO"}</span>
            </button>
          </form>
        </div>

        {/* Right Preview & Score: 5 cols */}
        <div className="lg:col-span-5 space-y-6">
          {/* Rank Math SEO Score Box */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="text-indigo-600" size={18} />
                <h3 className="text-sm font-bold text-slate-900">Rank Math SEO Score</h3>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  score >= 80
                    ? "bg-emerald-100 text-emerald-800"
                    : score >= 50
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {score} / 100
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                {kw ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <XCircle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className={kw ? "text-slate-700" : "text-slate-400"}>
                  Focus keyword specified
                </span>
              </div>

              <div className="flex items-center gap-2">
                {kw && title.toLowerCase().includes(kw) ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <XCircle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className={kw && title.toLowerCase().includes(kw) ? "text-slate-700" : "text-slate-400"}>
                  Focus keyword in SEO title
                </span>
              </div>

              <div className="flex items-center gap-2">
                {title.length >= 35 && title.length <= 65 ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <XCircle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className={title.length >= 35 && title.length <= 65 ? "text-slate-700" : "text-slate-400"}>
                  SEO Title length (35–65 chars)
                </span>
              </div>

              <div className="flex items-center gap-2">
                {kw && description.toLowerCase().includes(kw) ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <XCircle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className={kw && description.toLowerCase().includes(kw) ? "text-slate-700" : "text-slate-400"}>
                  Focus keyword in meta description
                </span>
              </div>

              <div className="flex items-center gap-2">
                {description.length >= 110 && description.length <= 165 ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <XCircle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className={description.length >= 110 && description.length <= 165 ? "text-slate-700" : "text-slate-400"}>
                  Meta description length (110–165 chars)
                </span>
              </div>

              <div className="flex items-center gap-2">
                {canonical.trim().startsWith("http") ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <XCircle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className={canonical.trim().startsWith("http") ? "text-slate-700" : "text-slate-400"}>
                  Absolute canonical URL set
                </span>
              </div>
            </div>
          </div>

          {/* Live Google Search Snippet Preview */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Globe size={16} className="text-indigo-600" />
                <span>Google SERP Preview</span>
              </h3>
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPreviewMode("desktop")}
                  className={`px-2 py-0.5 rounded-md ${
                    previewMode === "desktop" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("mobile")}
                  className={`px-2 py-0.5 rounded-md ${
                    previewMode === "mobile" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                  }`}
                >
                  Mobile
                </button>
              </div>
            </div>

            {/* Google Result Card */}
            <div className="mt-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs font-sans">
              <div className="flex items-center gap-2 text-xs text-[#202124] mb-1">
                <div className="h-4.5 w-4.5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[9px] font-bold text-slate-700">
                  SW
                </div>
                <div className="truncate">
                  <span className="font-medium text-slate-900">Sayed Waqilul Hafiz</span>
                  <span className="text-slate-400 ml-1">
                    https://www.wakilhafiz.com{activePageObj?.path}
                  </span>
                </div>
              </div>

              <div className="text-[17px] leading-snug text-[#1A0DAB] hover:underline cursor-pointer font-normal line-clamp-1">
                {title || "Please enter an SEO title..."}
              </div>

              <div className="text-xs text-[#4D5156] mt-1.5 leading-relaxed line-clamp-2">
                {description || "Please enter a meta description to see how it will appear in Google search results."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminSeoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center p-16">
          <p className="text-xs font-semibold text-slate-500">Loading On-Page SEO Editor...</p>
        </div>
      }
    >
      <AdminSeoContent />
    </Suspense>
  );
}
