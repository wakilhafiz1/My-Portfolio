"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Save,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Sparkles,
  Eye,
  FileEdit,
} from "lucide-react";
import { BlogPost } from "@/lib/admin-store";

interface BlogFormProps {
  initialData?: BlogPost;
  isEditing?: boolean;
}

export function BlogForm({ initialData, isEditing = false }: BlogFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "AI Search");
  const [tags, setTags] = useState(initialData?.tags?.join(", ") || "AEO, GEO, AI Search");
  const [author, setAuthor] = useState(initialData?.author || "Sayed Waqilul Hafiz");
  const [published, setPublished] = useState(initialData?.published ?? true);
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initialData?.seoDescription || "");

  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Auto-generate slug when title changes (if new post or slug is unmodified)
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEditing || !slug) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setSlug(generatedSlug);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const postPayload = {
      id: initialData?.id,
      title: title.trim(),
      slug: slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: description.trim() || content.slice(0, 150).replace(/\n/g, " "),
      content: content.trim(),
      category: category.trim(),
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      author: author.trim(),
      published,
      seoTitle: seoTitle.trim() || title.trim(),
      seoDescription: seoDescription.trim() || description.trim(),
    };

    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postPayload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save post.");

      setMessage({
        type: "success",
        text: `Article "${postPayload.title}" ${isEditing ? "updated" : "published"} successfully!`,
      });

      if (!isEditing) {
        setTimeout(() => {
          router.push("/admin/blog");
        }, 1200);
      }
    } catch (err: unknown) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Error saving post." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top back bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Articles</span>
        </Link>

        <span className="text-xs text-slate-400">
          {isEditing ? `Editing: ${initialData?.slug}` : "Drafting New Article"}
        </span>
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

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Content Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-5">
          {/* Title */}
          <div>
            <label htmlFor="postTitle" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Article Title
            </label>
            <input
              id="postTitle"
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. How to Optimize Your Website for Google AI Overviews in 2026"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-lg font-bold text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all placeholder:font-normal"
            />
          </div>

          {/* Slug */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-400">Permalink:</span>
            <span className="text-slate-400">https://www.wakilhafiz.com/blog/</span>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-600 w-64"
            />
          </div>

          {/* Excerpt / Short Description */}
          <div>
            <label htmlFor="postDesc" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Excerpt / Summary
            </label>
            <textarea
              id="postDesc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A brief summary for cards and search snippets (1–2 sentences)..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
          </div>

          {/* Write / Preview Tab switcher */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Article Body (Markdown / Text)
              </label>
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveTab("write")}
                  className={`flex items-center gap-1 px-3 py-1 rounded-md ${
                    activeTab === "write" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                  }`}
                >
                  <FileEdit size={12} />
                  <span>Write</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("preview")}
                  className={`flex items-center gap-1 px-3 py-1 rounded-md ${
                    activeTab === "preview" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                  }`}
                >
                  <Eye size={12} />
                  <span>Preview</span>
                </button>
              </div>
            </div>

            {activeTab === "write" ? (
              <textarea
                rows={14}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your article here... Supports Markdown (## Headings, **bold**, lists, quotes, links)."
                className="w-full p-4 rounded-2xl border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all leading-relaxed"
              />
            ) : (
              <div className="w-full min-h-[300px] p-6 rounded-2xl border border-slate-200 bg-slate-50/60 text-slate-800 text-sm leading-relaxed whitespace-pre-wrap">
                {content || <span className="text-slate-400">Nothing to preview yet.</span>}
              </div>
            )}
          </div>
        </div>

        {/* Publishing & Categorization Settings Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100">
            Publishing &amp; Metadata
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white"
              >
                <option value="AI Search">AI Search (AEO / GEO)</option>
                <option value="Technical SEO">Technical SEO</option>
                <option value="On-Page SEO">On-Page SEO</option>
                <option value="Off-Page SEO">Off-Page SEO</option>
                <option value="Case Studies">Case Studies</option>
                <option value="General SEO">General SEO</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="AEO, GEO, AI Search"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Sayed Waqilul Hafiz"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span className="text-xs font-bold text-slate-800">
                Publish immediately (Visible on live website)
              </span>
            </label>
          </div>
        </div>

        {/* On-Page SEO Box (Yoast / Rank Math style) */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-600" />
              <span>Rank Math Article SEO Settings</span>
            </h3>
            <span className="text-xs text-slate-400">Custom SERP metadata</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Custom SEO Title
                </label>
                <span className="text-[11px] text-slate-400">
                  {(seoTitle || title).length} chars (best 40–60)
                </span>
              </div>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder={title || "SEO Title"}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Custom Meta Description
                </label>
                <span className="text-[11px] text-slate-400">
                  {(seoDescription || description).length} chars (best 120–160)
                </span>
              </div>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder={description || "Meta description for Google..."}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>

            {/* Live SERP Preview */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-sans">
              <div className="flex items-center gap-1.5 text-[11px] text-[#202124] mb-1">
                <Globe size={13} className="text-indigo-600" />
                <span className="text-slate-500 font-mono">
                  https://www.wakilhafiz.com/blog/{slug || "article-slug"}
                </span>
              </div>
              <div className="text-base text-[#1A0DAB] hover:underline font-normal line-clamp-1 leading-snug">
                {seoTitle || title || "Your Article Title"}
              </div>
              <div className="text-xs text-[#4D5156] mt-1 line-clamp-2 leading-relaxed">
                {seoDescription || description || "Your article meta description will appear here in Google search results."}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-8 py-3 text-sm font-semibold shadow-md transition-all disabled:opacity-50"
          >
            <Save size={16} />
            <span>{saving ? "Saving Article..." : isEditing ? "Update Article" : "Publish Article"}</span>
          </button>
          <Link
            href="/admin/blog"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-4 py-3"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
