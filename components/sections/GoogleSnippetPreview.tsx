"use client";

import { useState } from "react";

export function GoogleSnippetPreview() {
  const [title, setTitle] = useState("Technical SEO Audit Checklist for Small Websites | Example Brand");
  const [desc, setDesc] = useState("A simple checklist to find crawling, indexing and speed problems on your site, and fix the ones that matter most first.");
  const [url, setUrl] = useState("https://example.com/blog/technical-seo-audit-checklist");

  const cut = (str: string, max: number) => {
    return str.length > max ? str.slice(0, max - 1).trimEnd() + "…" : str;
  };

  const formattedUrl = url
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "")
    .split("/")
    .join(" › ") || "example.com";

  const titleLength = title.length;
  const descLength = desc.length;

  const getTitleStatus = () => {
    if (titleLength === 0 || titleLength > 60) return "text-orange-600";
    if (titleLength >= 30) return "text-emerald-600 font-medium";
    return "text-slate-500";
  };

  const getDescStatus = () => {
    if (descLength === 0 || descLength > 160) return "text-orange-600";
    if (descLength >= 110) return "text-emerald-600 font-medium";
    return "text-slate-500";
  };

  return (
    <div className="rounded-2xl border border-[#E4E8F2] bg-white p-7 shadow-xs">
      <h3 className="text-xl font-bold text-slate-900">Google snippet preview</h3>
      <p className="mt-1 text-sm text-slate-500">
        See how a title and description may look in search results. Example text is filled in, replace it with yours.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="snip-title" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Page title
          </label>
          <input
            id="snip-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
          <div className={`mt-1.5 text-xs ${getTitleStatus()}`}>
            {titleLength} characters (best 30 to 60)
          </div>
        </div>

        <div>
          <label htmlFor="snip-desc" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Meta description
          </label>
          <textarea
            id="snip-desc"
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
          <div className={`mt-1.5 text-xs ${getDescStatus()}`}>
            {descLength} characters (best 110 to 160)
          </div>
        </div>

        <div>
          <label htmlFor="snip-url" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Page URL
          </label>
          <input
            id="snip-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        {/* Live SERP Snippet Box */}
        <div className="mt-6 rounded-xl border border-[#E4E8F2] bg-white p-4.5 shadow-xs font-sans">
          <div className="flex items-center gap-2 text-xs text-[#4D5156] mb-1">
            <span className="h-5 w-5 rounded-full bg-slate-100 border border-slate-200 inline-block flex-shrink-0" />
            <span className="truncate">{formattedUrl}</span>
          </div>
          <div className="text-lg text-[#1A0DAB] hover:underline cursor-pointer leading-snug break-words">
            {cut(title, 60) || "Page title"}
          </div>
          <div className="mt-1 text-sm text-[#4D5156] leading-relaxed break-words">
            {cut(desc, 160) || "Your meta description will appear here."}
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          Approximate preview. Google actually cuts text by pixel width, not character count.
        </p>
      </div>
    </div>
  );
}
