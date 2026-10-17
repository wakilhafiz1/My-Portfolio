"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  KeyRound,
  Database,
  Download,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Server,
  Lock,
  Eye,
  EyeOff,
  Save,
  Check,
} from "lucide-react";

export default function AdminSettingsPage() {
  // Credentials change states
  const [currentUsername, setCurrentUsername] = useState("admin");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("admin");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [updatingCreds, setUpdatingCreds] = useState(false);
  const [credsMessage, setCredsMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Backup states
  const [downloading, setDownloading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Fetch current username on mount
  useEffect(() => {
    fetchCurrentCredentials();
  }, []);

  const fetchCurrentCredentials = async () => {
    try {
      const res = await fetch("/api/admin/credentials");
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const data = await res.json();
      if (data.username) {
        setCurrentUsername(data.username);
        setNewUsername(data.username);
      }
    } catch (e) {
      console.error("Error fetching credentials:", e);
    }
  };

  // Handle password & username update
  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredsMessage(null);

    if (!currentPassword) {
      setCredsMessage({ type: "error", text: "Please enter your current password." });
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setCredsMessage({
        type: "error",
        text: "New password must be at least 6 characters long.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setCredsMessage({
        type: "error",
        text: "New password and confirmation password do not match.",
      });
      return;
    }

    setUpdatingCreds(true);

    try {
      const res = await fetch("/api/admin/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newUsername: newUsername.trim(),
          newPassword,
          confirmPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update credentials.");
      }

      setCredsMessage({
        type: "success",
        text: "Your username and password have been successfully updated! Use your new credentials for future logins.",
      });

      setCurrentUsername(data.username || newUsername.trim());
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      setCredsMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error updating credentials.",
      });
    } finally {
      setUpdatingCreds(false);
    }
  };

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

    if (
      !confirm(
        "Restoring this backup will replace current SEO settings and blog posts. Do you wish to continue?"
      )
    ) {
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
          Change your admin login credentials, view session security, and manage database backups.
        </p>
      </div>

      {/* Change Credentials Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
              <KeyRound size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Change Username &amp; Password
              </h2>
              <p className="text-xs text-slate-500">
                Update your login password and administrative username
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700 self-start sm:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Active Username: <strong>{currentUsername}</strong></span>
          </div>
        </div>

        {credsMessage && (
          <div
            className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 ${
              credsMessage.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {credsMessage.type === "success" ? (
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle size={16} className="text-rose-600 shrink-0" />
            )}
            <span>{credsMessage.text}</span>
          </div>
        )}

        <form onSubmit={handleUpdateCredentials} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* New Username */}
            <div>
              <label
                htmlFor="newUsername"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                New Username
              </label>
              <input
                id="newUsername"
                type="text"
                required
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="Enter new username"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Current Password */}
            <div>
              <label
                htmlFor="currentPassword"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Current Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="currentPassword"
                  type={showCurrentPassword ? "text" : "password"}
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showCurrentPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label
                htmlFor="newPassword"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                New Password (minimum 6 characters)
              </label>
              <div className="relative">
                <input
                  id="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter strong new password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showNewPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-type new password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={updatingCreds}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-semibold shadow-md transition-all disabled:opacity-50"
            >
              <Save size={15} />
              <span>{updatingCreds ? "Updating..." : "Save New Password"}</span>
            </button>
          </div>
        </form>

        <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-indigo-900">
            <Lock size={14} />
            <span>Alternative: Changing Credentials via Vercel Environment Variables</span>
          </div>
          <p className="text-indigo-800 leading-relaxed text-[11px]">
            You can also configure credentials directly in your Vercel Dashboard (<code className="bg-white px-1 py-0.5 rounded font-mono">Settings &rarr; Environment Variables</code>):
          </p>
          <div className="bg-white/80 p-3 rounded-xl border border-indigo-200/60 font-mono text-[11px] text-indigo-900 space-y-1">
            <div><strong>ADMIN_USERNAME</strong> = your_custom_username</div>
            <div><strong>ADMIN_PASSWORD</strong> = your_custom_password</div>
            <div><strong>ADMIN_JWT_SECRET</strong> = a_random_32_character_string</div>
          </div>
          <p className="text-[11px] text-indigo-700">
            If environment variables are provided in Vercel, they take highest priority and protect against accidental overwrites.
          </p>
        </div>
      </div>

      {/* Cloud Database / Upstash Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-4">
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
            Your admin panel stores SEO changes, GSC codes, blog posts, and credentials directly in <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800">data/admin-store.json</code>.
          </p>
          <p>
            To enable 100% persistent cloud saves on Vercel without creating git commits for every edit, you can optionally connect a free <strong>Upstash Redis</strong> database in Vercel Environment Variables:
          </p>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-800 space-y-1">
            <div>UPSTASH_REDIS_REST_URL = https://your-redis.upstash.io</div>
            <div>UPSTASH_REDIS_REST_TOKEN = your_upstash_token</div>
          </div>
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
