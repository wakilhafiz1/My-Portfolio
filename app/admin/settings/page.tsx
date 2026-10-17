"use client";

import { useState } from "react";
import {
  Shield,
  KeyRound,
  Database,
  Download,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Info,
  Server,
  Lock,
} from "lucide-react";

export default function AdminSettingsPage() {
  const [downloading, setDownloading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Download complete JSON backup
  const handleDownloadBackup = async () => {
    setDownloading(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/backup");
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      if (!res.ok) throw new Error("Failed to download backup.");
      const data = await res.json();

      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `wakilhafiz-seo-backup-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setStatusMessage({
        type: "success",
        text: "Backup exported successfully! Keep this file in a safe place.",
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error exporting backup.",
      });
    } finally {
      setDownloading(false);
    }
  };

  // Restore from uploaded JSON
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm("Restoring this backup will replace current SEO settings and blog posts. Do you wish to continue?")) {
      e.target.value = "";
      return;
    }

    setUploading(true);
    setStatusMessage(null);

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });

      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to restore backup.");

      setStatusMessage({
        type: "success",
        text: "Backup restored successfully! All SEO settings and blog articles are updated.",
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Invalid JSON file.",
      });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Shield className="text-indigo-600" size={24} />
          <span>Security &amp; System Settings</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage your administrative credentials, session encryption, database storage, and backups.
        </p>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 ${
            statusMessage.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertTriangle size={16} />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Admin Authentication Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <KeyRound size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Admin Login Credentials</h2>
            <p className="text-xs text-slate-500">
              Current login parameters and credential management
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Default Username
            </span>
            <code className="text-sm font-mono font-bold text-slate-800">admin</code>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Default Password
            </span>
            <code className="text-sm font-mono font-bold text-slate-800">seoexpert2026</code>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-indigo-900">
            <Lock size={14} />
            <span>How to Change Your Password &amp; Username:</span>
          </div>
          <p className="text-indigo-800 leading-relaxed">
            For maximum security, you can customize your login credentials without editing code. In your Vercel Dashboard, go to:
          </p>
          <div className="bg-white/80 p-3 rounded-xl border border-indigo-200/60 font-mono text-[11px] text-indigo-900 space-y-1">
            <div><strong>ADMIN_USERNAME</strong> = your_new_username</div>
            <div><strong>ADMIN_PASSWORD</strong> = your_strong_secret_password</div>
            <div><strong>ADMIN_SESSION_SECRET</strong> = a_random_32_character_string</div>
          </div>
          <p className="text-[11px] text-indigo-700">
            Sessions are signed using HMAC-SHA256 encrypted HTTP-Only cookies with <code className="bg-white px-1 py-0.5 rounded">SameSite=Lax</code> and automatic TLS protection in production.
          </p>
        </div>
      </div>

      {/* Cloud Database / Upstash Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
            <Server size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Cloud Data Persistence</h2>
            <p className="text-xs text-slate-500">
              Zero-redeploy instant cloud syncing via Upstash Redis
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
          <p>
            Your admin panel stores SEO changes, GSC codes, and blog posts directly in <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800">data/admin-store.json</code> locally.
          </p>
          <p>
            To enable 100% persistent cloud saves on Vercel without creating git commits for every post, you can link a free <strong>Upstash Redis</strong> database by setting:
          </p>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-800 space-y-1">
            <div>UPSTASH_REDIS_REST_URL = https://your-redis.upstash.io</div>
            <div>UPSTASH_REDIS_REST_TOKEN = your_upstash_token</div>
          </div>
          <p className="text-[11px] text-slate-400">
            If these environment variables are absent, the application seamlessly reads from and writes to the bundled JSON store.
          </p>
        </div>
      </div>

      {/* Backup & Restore Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
            <Database size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Backup &amp; Restore</h2>
            <p className="text-xs text-slate-500">
              Export and import your entire website SEO metadata and published articles
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl border border-slate-200 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Export Data Backup
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Download all page SEO tags, verification codes, and blog articles as a single JSON file.
            </p>
            <button
              type="button"
              onClick={handleDownloadBackup}
              disabled={downloading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-4 py-2.5 text-xs font-semibold shadow-xs transition-all disabled:opacity-50"
            >
              <Download size={14} />
              <span>{downloading ? "Generating..." : "Download JSON Backup"}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Restore from Backup
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Upload a previously exported JSON backup file to instantly restore your content and SEO.
            </p>
            <label className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-800 px-4 py-2.5 text-xs font-semibold shadow-xs cursor-pointer transition-all">
              <Upload size={14} />
              <span>{uploading ? "Restoring..." : "Select File to Restore"}</span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
