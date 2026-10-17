"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Image as ImageIcon,
  Search,
  CheckCircle2,
  AlertTriangle,
  Save,
  Plus,
  Trash2,
  ExternalLink,
  Sparkles,
  LayoutGrid,
  List,
  Eye,
  Info,
  Check,
  RefreshCw,
  X,
  FileImage,
} from "lucide-react";
import { MediaItem } from "@/lib/admin-store";

export default function AdminMediaPage() {
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Media Form state
  const [newItem, setNewItem] = useState<Partial<MediaItem>>({
    id: "",
    title: "",
    src: "",
    alt: "",
    focusKeyword: "",
    caption: "",
    description: "",
    usedIn: "General / Blog",
  });

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Fetch Media List on Mount
  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/media");
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const data = await res.json();
      if (data.media) {
        setMediaList(data.media);
      }
    } catch (e) {
      console.error("Error loading media:", e);
      setMessage({ type: "error", text: "Failed to load media list." });
    } finally {
      setLoading(false);
    }
  };

  // Handle local text change in a specific item
  const handleItemChange = (id: string, field: keyof MediaItem, value: string) => {
    setMediaList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
    if (editingItem && editingItem.id === id) {
      setEditingItem((prev) => (prev ? { ...prev, [field]: value } : null));
    }
  };

  // Save single item
  const handleSaveSingle = async (item: MediaItem) => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save image SEO.");
      }

      setMessage({
        type: "success",
        text: `Image SEO for '${item.title}' successfully updated!`,
      });
      setTimeout(() => setMessage(null), 4000);
    } catch (err: unknown) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error saving image SEO.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Save all items in bulk
  const handleSaveAll = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ media: mediaList }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save media list.");
      }

      setMessage({
        type: "success",
        text: "All media Alt Texts and Image SEO settings saved successfully!",
      });
      setTimeout(() => setMessage(null), 4000);
    } catch (err: unknown) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error saving changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Add new custom media item
  const handleAddNewMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.id || !newItem.title || !newItem.src) {
      setMessage({ type: "error", text: "Please enter an Image ID, Title, and Source URL." });
      return;
    }

    const cleanId = newItem.id.trim().toLowerCase().replace(/\s+/g, "-");
    const itemToAdd: MediaItem = {
      id: cleanId,
      title: newItem.title.trim(),
      src: newItem.src.trim(),
      alt: newItem.alt?.trim() || newItem.title.trim(),
      focusKeyword: newItem.focusKeyword?.trim() || "",
      caption: newItem.caption?.trim() || "",
      description: newItem.description?.trim() || "",
      usedIn: newItem.usedIn?.trim() || "Website Component",
      width: 800,
      height: 600,
      fileSize: "Web Asset",
      fileType: "image/jpeg",
    };

    setSaving(true);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", item: itemToAdd }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to add media item.");
      }

      setMediaList(data.media || [...mediaList, itemToAdd]);
      setIsAddModalOpen(false);
      setNewItem({
        id: "",
        title: "",
        src: "",
        alt: "",
        focusKeyword: "",
        caption: "",
        description: "",
        usedIn: "General / Blog",
      });
      setMessage({
        type: "success",
        text: `New media item '${itemToAdd.title}' added successfully!`,
      });
    } catch (err: unknown) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error adding media item.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Delete custom media item
  const handleDeleteMedia = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to remove '${title}' from the media manager?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete item.");
      }

      setMediaList((prev) => prev.filter((m) => m.id !== id));
      if (editingItem?.id === id) setEditingItem(null);
      setMessage({ type: "success", text: `'${title}' was removed.` });
    } catch (err: unknown) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error deleting media item.",
      });
    }
  };

  // Filter & Search logic
  const filteredList = mediaList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.alt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.focusKeyword && item.focusKeyword.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.usedIn.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilter === "all") return true;
    if (selectedFilter === "home") return item.usedIn.toLowerCase().includes("home");
    if (selectedFilter === "about") return item.usedIn.toLowerCase().includes("about");
    if (selectedFilter === "contact") return item.usedIn.toLowerCase().includes("contact");
    if (selectedFilter === "social") return item.usedIn.toLowerCase().includes("social") || item.usedIn.toLowerCase().includes("opengraph");
    return true;
  });

  // Stats calculations
  const totalImages = mediaList.length;
  const optimizedAltCount = mediaList.filter((m) => m.alt && m.alt.trim().length >= 10).length;
  const keywordsSetCount = mediaList.filter((m) => m.focusKeyword && m.focusKeyword.trim().length > 0).length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <ImageIcon size={22} />
            </div>
            <span>Media Library &amp; Image SEO</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage Alt Texts, Focus Keywords, Image Titles, and SEO rankings for all pictures used across your website.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 text-xs font-semibold shadow-xs transition-colors"
          >
            <Plus size={14} className="text-indigo-600" />
            <span>Add Custom Image</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-5 py-2.5 text-xs font-semibold shadow-md transition-all disabled:opacity-50"
          >
            <Save size={14} />
            <span>{saving ? "Saving All..." : "Save All Media SEO"}</span>
          </button>
        </div>
      </div>

      {/* Global Status Message */}
      {message && (
        <div
          className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 transition-all ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
          ) : (
            <AlertTriangle size={16} className="text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4.5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Media Assets
            </span>
            <p className="text-2xl font-extrabold text-slate-900 mt-0.5">{totalImages}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Website pictures &amp; OpenGraph cards</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <FileImage size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4.5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Alt Text Coverage
            </span>
            <p className="text-2xl font-extrabold text-emerald-600 mt-0.5">
              {optimizedAltCount} / {totalImages}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {totalImages > 0 ? Math.round((optimizedAltCount / totalImages) * 100) : 0}% accessible &amp; Google ready
            </p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4.5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Focus Keywords Tagged
            </span>
            <p className="text-2xl font-extrabold text-indigo-600 mt-0.5">
              {keywordsSetCount} / {totalImages}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rank for Google Image queries</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Sparkles size={20} />
          </div>
        </div>
      </div>

      {/* Search, Filter & View Controls */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search image, alt text, or keyword..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Filters & View Switcher */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => setSelectedFilter("all")}
              className={`px-3 py-1 rounded-lg transition-all ${
                selectedFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "hover:text-slate-900"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter("home")}
              className={`px-3 py-1 rounded-lg transition-all ${
                selectedFilter === "home" ? "bg-white text-slate-900 shadow-xs" : "hover:text-slate-900"
              }`}
            >
              Homepage
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter("about")}
              className={`px-3 py-1 rounded-lg transition-all ${
                selectedFilter === "about" ? "bg-white text-slate-900 shadow-xs" : "hover:text-slate-900"
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter("contact")}
              className={`px-3 py-1 rounded-lg transition-all ${
                selectedFilter === "contact" ? "bg-white text-slate-900 shadow-xs" : "hover:text-slate-900"
              }`}
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "grid" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-400 hover:text-slate-600"
              }`}
              title="Grid View"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "table" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-400 hover:text-slate-600"
              }`}
              title="Table View"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-12 text-center text-xs text-slate-400 flex flex-col items-center gap-3">
          <RefreshCw size={24} className="animate-spin text-indigo-600" />
          <span>Loading media items &amp; SEO settings...</span>
        </div>
      ) : filteredList.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-12 text-center text-xs text-slate-500">
          No media items found matching &quot;{searchQuery}&quot;.
        </div>
      ) : viewMode === "grid" ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredList.map((item) => {
            const hasKeywordInAlt =
              Boolean(item.focusKeyword?.trim()) &&
              item.alt.toLowerCase().includes((item.focusKeyword || "").toLowerCase());

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:border-indigo-200 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  {/* Image Card Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-3">
                      <div className="relative h-16 w-16 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                        <Image
                          src={item.src}
                          alt={item.alt || item.title}
                          fill
                          className="object-cover object-top"
                          unoptimized={item.src.includes("opengraph")}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100/60 inline-block">
                          {item.usedIn}
                        </span>
                        <h2 className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">
                          {item.title}
                        </h2>
                        <span className="text-[11px] font-mono text-slate-400 block mt-0.5">
                          {item.src}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingItem(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        title="Open Full Inspector & Google Preview"
                      >
                        <Eye size={15} />
                      </button>
                      {!["hero-portrait", "about-portrait", "contact-avatar", "closing-cta-avatar", "og-image"].includes(item.id) && (
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(item.id, item.title)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Media"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Form Inputs for this item */}
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    {/* Alt Text Input */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1">
                          <span>Image Alt Text</span>
                          <span className="text-rose-500">*</span>
                        </label>
                        <span
                          className={`text-[10px] font-mono ${
                            item.alt.length > 125
                              ? "text-amber-600 font-bold"
                              : item.alt.length < 20
                              ? "text-slate-400"
                              : "text-emerald-600 font-semibold"
                          }`}
                        >
                          {item.alt.length} chars (rec. 40-125)
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={item.alt}
                        onChange={(e) => handleItemChange(item.id, "alt", e.target.value)}
                        placeholder="Descriptive alt text for Google Image search..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-100 leading-relaxed"
                      />
                    </div>

                    {/* Focus Keyword & Title Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Focus Keyword
                        </label>
                        <input
                          type="text"
                          value={item.focusKeyword || ""}
                          onChange={(e) => handleItemChange(item.id, "focusKeyword", e.target.value)}
                          placeholder="e.g. SEO Expert"
                          className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Image SEO Title
                        </label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleItemChange(item.id, "title", e.target.value)}
                          placeholder="Image title attribute"
                          className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Status & Save button */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    {item.alt.trim().length >= 15 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <Check size={12} className="text-emerald-600" />
                        <span>Alt Text OK</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                        <AlertTriangle size={12} className="text-amber-500" />
                        <span>Short Alt Text</span>
                      </span>
                    )}

                    {item.focusKeyword && (
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          hasKeywordInAlt
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {hasKeywordInAlt ? "Keyword in Alt ✓" : "Keyword missing in Alt"}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSaveSingle(item)}
                    disabled={saving}
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50"
                  >
                    <Save size={12} />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Image</th>
                  <th className="py-3 px-4">Title &amp; Location</th>
                  <th className="py-3 px-4">Alt Text (Alternative Text)</th>
                  <th className="py-3 px-4">Focus Keyword</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredList.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          className="object-cover object-top"
                          unoptimized={item.src.includes("opengraph")}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <b className="text-slate-900 block truncate">{item.title}</b>
                      <span className="text-[10px] text-indigo-600 font-semibold">{item.usedIn}</span>
                    </td>
                    <td className="py-3 px-4 max-w-sm">
                      <input
                        type="text"
                        value={item.alt}
                        onChange={(e) => handleItemChange(item.id, "alt", e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="text"
                        value={item.focusKeyword || ""}
                        onChange={(e) => handleItemChange(item.id, "focusKeyword", e.target.value)}
                        placeholder="Keyword"
                        className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                      />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingItem(item)}
                          className="p-1 text-slate-400 hover:text-indigo-600"
                          title="Inspector"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveSingle(item)}
                          className="p-1 text-slate-600 hover:text-indigo-600"
                          title="Save"
                        >
                          <Save size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FULL INSPECTOR & GOOGLE IMAGE PREVIEW MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                  <ImageIcon size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Image SEO Inspector &amp; Google Preview
                  </h3>
                  <p className="text-xs text-slate-500">
                    {editingItem.usedIn} · ID: {editingItem.id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Google Image Search SERP Preview Card */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5 flex items-center gap-1.5">
                <Sparkles size={13} className="text-indigo-600" />
                <span>Google Image Search SERP Preview</span>
              </span>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-4">
                <div className="relative h-20 w-20 rounded-xl overflow-hidden bg-slate-200 shrink-0 border border-slate-300/80">
                  <Image
                    src={editingItem.src}
                    alt={editingItem.alt || editingItem.title}
                    fill
                    className="object-cover object-top"
                    unoptimized={editingItem.src.includes("opengraph")}
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 block">
                    wakilhafiz.com › images
                  </span>
                  <b className="text-xs text-indigo-900 font-bold block line-clamp-1 hover:underline cursor-pointer">
                    {editingItem.title}
                  </b>
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {editingItem.alt || "No Alt text defined yet."}
                  </p>
                  {editingItem.focusKeyword && (
                    <span className="inline-block mt-1 text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
                      Keyword: {editingItem.focusKeyword}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Editing Form */}
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Alternative Text (Alt Text)
                </label>
                <textarea
                  rows={3}
                  value={editingItem.alt}
                  onChange={(e) => handleItemChange(editingItem.id, "alt", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 leading-relaxed"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Accurately describes what is in the photo for search engines and screen readers. Include your primary keyword naturally.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Focus Keyword
                  </label>
                  <input
                    type="text"
                    value={editingItem.focusKeyword || ""}
                    onChange={(e) => handleItemChange(editingItem.id, "focusKeyword", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Image SEO Title
                  </label>
                  <input
                    type="text"
                    value={editingItem.title}
                    onChange={(e) => handleItemChange(editingItem.id, "title", e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Image Caption / Description
                </label>
                <input
                  type="text"
                  value={editingItem.description || ""}
                  onChange={(e) => handleItemChange(editingItem.id, "description", e.target.value)}
                  placeholder="Optional context description"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleSaveSingle(editingItem);
                  setEditingItem(null);
                }}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold shadow-md disabled:opacity-50"
              >
                <Save size={13} />
                <span>Save Image SEO</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEW MEDIA MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Plus size={16} className="text-indigo-600" />
                <span>Add Custom Image / Media</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddNewMedia} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Image Identifier ID <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newItem.id}
                  onChange={(e) => setNewItem({ ...newItem, id: e.target.value })}
                  placeholder="e.g. blog-cover-1 or client-logo"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Image Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  placeholder="Descriptive title"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Image Source URL / Path <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newItem.src}
                  onChange={(e) => setNewItem({ ...newItem, src: e.target.value })}
                  placeholder="e.g. /images/my-image.jpg or https://..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  SEO Alt Text
                </label>
                <input
                  type="text"
                  value={newItem.alt}
                  onChange={(e) => setNewItem({ ...newItem, alt: e.target.value })}
                  placeholder="Google Alt text"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Focus Keyword
                  </label>
                  <input
                    type="text"
                    value={newItem.focusKeyword}
                    onChange={(e) => setNewItem({ ...newItem, focusKeyword: e.target.value })}
                    placeholder="Keyword"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Used In
                  </label>
                  <input
                    type="text"
                    value={newItem.usedIn}
                    onChange={(e) => setNewItem({ ...newItem, usedIn: e.target.value })}
                    placeholder="Page / Section"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 text-xs font-semibold shadow-md disabled:opacity-50"
                >
                  <Plus size={14} />
                  <span>Add to Media SEO</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
