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
  Mail,
  Send,
  RefreshCw,
  Sparkles,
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

  // Email OTP Verification States
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [devCodeNotice, setDevCodeNotice] = useState<string | null>(null);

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

  // Step 1: Send OTP to Email
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredsMessage(null);
    setDevCodeNotice(null);

    const cleanUser = newUsername.trim();
    if (cleanUser.length < 3) {
      setCredsMessage({
        type: "error",
        text: "New username must be at least 3 characters long.",
      });
      return;
    }

    if (!newPassword || newPassword.length < 6) {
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

    setSendingOtp(true);

    try {
      const res = await fetch("/api/admin/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          purpose: "change_credentials",
          newUsername: cleanUser,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send verification email.");
      }

      setOtpSent(true);
      if (data.isDevFallback && data.devCode) {
        setDevCodeNotice(data.devCode);
      }

      setCredsMessage({
        type: "success",
        text: data.message || "Verification code sent to your email! Please enter the 6 digits below.",
      });
    } catch (err: unknown) {
      setCredsMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error sending verification code.",
      });
    } finally {
      setSendingOtp(false);
    }
  };

  // Step 2: Verify OTP and Activate Credentials
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredsMessage(null);

    const cleanOtp = otpCode.trim();
    if (cleanOtp.length < 6) {
      setCredsMessage({
        type: "error",
        text: "Please enter the complete 6-digit code.",
      });
      return;
    }

    setVerifyingOtp(true);

    try {
      const res = await fetch("/api/admin/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp: cleanOtp }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Verification failed. Please check the code.");
      }

      setCredsMessage({
        type: "success",
        text: "Congratulations! Your new username and password are now verified and active. You will use these new credentials to log in from now on.",
      });

      setCurrentUsername(data.username || newUsername.trim());
      setOtpSent(false);
      setOtpCode("");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setDevCodeNotice(null);
    } catch (err: unknown) {
      setCredsMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Verification error.",
      });
    } finally {
      setVerifyingOtp(false);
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
          Verify and set custom admin login credentials via email, monitor active sessions, and manage backups.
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
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>Set Custom Username &amp; Password</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">
                  <Mail size={11} />
                  <span>Email Verified</span>
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Verify via <strong className="text-slate-700">waqilhafiz333@gmail.com</strong> to activate your new custom credentials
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

        {devCodeNotice && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2">
            <div>
              <span className="font-bold">Test/Dev Verification Code: </span>
              <span className="font-mono bg-white px-2 py-0.5 rounded border border-amber-300 font-bold text-sm tracking-wider">
                {devCodeNotice}
              </span>
            </div>
            <span className="text-[11px] text-amber-700">
              (Use this code below to verify)
            </span>
          </div>
        )}

        {!otpSent ? (
          /* Step 1: Input New Credentials Form */
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* New Username */}
              <div>
                <label
                  htmlFor="newUsername"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  New Username <span className="text-rose-500">*</span>
                </label>
                <input
                  id="newUsername"
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Enter custom username"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {/* Notification note */}
              <div className="flex flex-col justify-end">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 flex items-center gap-2">
                  <Mail size={15} className="text-indigo-600 shrink-0" />
                  <span>A 6-digit confirmation code will be sent to <strong>waqilhafiz333@gmail.com</strong></span>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  New Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter minimum 6 characters"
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
                  Confirm New Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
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
                disabled={sendingOtp}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-semibold shadow-md transition-all disabled:opacity-50"
              >
                <Send size={15} />
                <span>{sendingOtp ? "Sending Verification Code..." : "Send Verification Code to Email"}</span>
              </button>
            </div>
          </form>
        ) : (
          /* Step 2: OTP Verification Form */
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100">
              <p className="text-xs text-indigo-900 font-semibold mb-1">
                Enter Verification Code
              </p>
              <p className="text-[11px] text-indigo-700 mb-3">
                We sent a 6-digit confirmation code to <strong>waqilhafiz333@gmail.com</strong>.
              </p>

              <div className="max-w-xs">
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full text-center tracking-[8px] text-xl font-bold py-2.5 rounded-xl border border-indigo-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-mono"
                  autoFocus
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={verifyingOtp}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 text-xs font-semibold shadow-md transition-all disabled:opacity-50"
              >
                <CheckCircle2 size={15} />
                <span>{verifyingOtp ? "Verifying..." : "Verify & Activate New Credentials"}</span>
              </button>

              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="text-xs text-slate-500 hover:text-slate-800 px-3 py-2"
              >
                ← Edit details
              </button>
            </div>
          </form>
        )}

        <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-indigo-900">
            <Lock size={14} />
            <span>Permanent Cross-Device Persistence (Optional Vercel Environment Variables)</span>
          </div>
          <p className="text-indigo-800 leading-relaxed text-[11px]">
            Once verified, your credentials stay permanently active on this device. If you also want universal sync across every device without cookies, you can set them in your Vercel Dashboard (<code className="bg-white px-1 py-0.5 rounded font-mono">Settings &rarr; Environment Variables</code>):
          </p>
          <div className="bg-white/80 p-3 rounded-xl border border-indigo-200/60 font-mono text-[11px] text-indigo-900 space-y-1">
            <div><strong>ADMIN_USERNAME</strong> = your_chosen_username</div>
            <div><strong>ADMIN_PASSWORD</strong> = your_chosen_password</div>
            <div><strong>RESEND_API_KEY</strong> = re_... (for automated email dispatch)</div>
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
            className={`p-3.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
              statusMessage.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {statusMessage.type === "success" ? (
              <CheckCircle2 size={16} className="text-emerald-600" />
            ) : (
              <AlertTriangle size={16} className="text-rose-600" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Download JSON */}
          <div className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/50 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                Export Website Backup
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Download a complete JSON snapshot of all your on-page SEO tags, Google tracking codes, and published blog posts.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={handleDownloadBackup}
                disabled={downloading}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-xs font-semibold shadow-sm transition-all disabled:opacity-50"
              >
                <Download size={14} />
                <span>{downloading ? "Exporting..." : "Download JSON Snapshot"}</span>
              </button>
            </div>
          </div>

          {/* Upload JSON */}
          <div className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/50 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                Restore Website Backup
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Upload a previously exported JSON backup file to instantly restore your SEO configurations and blog posts.
              </p>
            </div>
            <div>
              <label className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 hover:border-indigo-600 hover:text-indigo-600 text-slate-700 px-4 py-2.5 text-xs font-semibold shadow-xs cursor-pointer transition-all">
                <Upload size={14} />
                <span>{uploading ? "Importing..." : "Upload JSON Backup"}</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
