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
  HelpCircle,
  ExternalLink,
} from "lucide-react";

export default function AdminSettingsPage() {
  // Credentials change states
  const [currentUsername, setCurrentUsername] = useState("admin");
  const [targetEmail, setTargetEmail] = useState("");
  const [newUsername, setNewUsername] = useState("admin");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Email OTP Verification States
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  const [credsMessage, setCredsMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Email / SMTP Settings State
  const [emailProvider, setEmailProvider] = useState<"gmail" | "resend">("gmail");
  const [gmailUser, setGmailUser] = useState("");
  const [gmailAppPassword, setGmailAppPassword] = useState("");
  const [resendApiKey, setResendApiKey] = useState("");
  const [hasGmailPass, setHasGmailPass] = useState(false);
  const [hasResendKey, setHasResendKey] = useState(false);
  const [testRecipient, setTestRecipient] = useState("");
  const [savingEmailConfig, setSavingEmailConfig] = useState(false);
  const [showAppPassHelp, setShowAppPassHelp] = useState(false);
  const [emailConfigMessage, setEmailConfigMessage] = useState<{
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

  // Fetch current username & email config on mount
  useEffect(() => {
    fetchCurrentCredentials();
    fetchEmailConfig();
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

  const fetchEmailConfig = async () => {
    try {
      const res = await fetch("/api/admin/email-config");
      if (res.ok) {
        const data = await res.json();
        if (data.config) {
          setEmailProvider(data.config.provider || "gmail");
          setGmailUser(data.config.gmailUser || "");
          setHasGmailPass(data.config.hasGmailAppPassword || false);
          setHasResendKey(data.config.hasResendApiKey || false);
          if (data.config.gmailUser && !targetEmail) {
            setTargetEmail(data.config.gmailUser);
          }
        }
      }
    } catch (e) {
      console.error("Error fetching email config:", e);
    }
  };

  // Save Email Configuration
  const handleSaveEmailConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEmailConfig(true);
    setEmailConfigMessage(null);

    try {
      const res = await fetch("/api/admin/email-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: emailProvider,
          gmailUser: gmailUser.trim(),
          gmailAppPassword: gmailAppPassword.trim() || undefined,
          resendApiKey: resendApiKey.trim() || undefined,
          testRecipient: testRecipient.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save email configuration.");
      }

      setEmailConfigMessage({
        type: "success",
        text: data.message || "Email settings saved successfully!",
      });

      if (gmailAppPassword) setHasGmailPass(true);
      if (resendApiKey) setHasResendKey(true);
      setGmailAppPassword("");
      setResendApiKey("");
    } catch (err: unknown) {
      setEmailConfigMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error saving email settings.",
      });
    } finally {
      setSavingEmailConfig(false);
    }
  };

  // Step 1: Send OTP to ANY Email Address
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredsMessage(null);

    const cleanEmail = targetEmail.trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setCredsMessage({
        type: "error",
        text: "Please enter a valid email address where the code will be sent.",
      });
      return;
    }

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
          email: cleanEmail,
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
      setCredsMessage({
        type: "success",
        text: data.message || `Verification code sent to ${cleanEmail}! Please check your inbox or spam folder.`,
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

  // Direct save credentials (no OTP required)
  const handleDirectSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredsMessage(null);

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
      const res = await fetch("/api/admin/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newUsername: cleanUser,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update credentials.");
      }

      setCurrentUsername(cleanUser);
      setCredsMessage({
        type: "success",
        text: `ইউজারনেম '${cleanUser}' এবং পাসওয়ার্ড সফলভাবে সরাসরি সেট করা হয়েছে! এখন থেকে আপনি এই নতুন পাসওয়ার্ড দিয়েই লগইন করতে পারবেন।`,
      });
    } catch (err: unknown) {
      setCredsMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error saving credentials.",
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
        text: "Please enter the complete 6-digit code received in your email.",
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
        text: "Credentials verified & activated! You can now use your new username and password for all future logins.",
      });

      setCurrentUsername(data.username || newUsername.trim());
      setOtpSent(false);
      setOtpCode("");
      setNewPassword("");
      setConfirmPassword("");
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
          Set custom admin credentials via email verification, configure email delivery (Gmail SMTP / Resend), and manage site backups.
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
                <span>Change Password &amp; Username via Gmail</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">
                  <Mail size={11} />
                  <span>Gmail OTP Verification</span>
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                আপনার জিমেইল এড্রেস দিয়ে সিকিউর ওটিপি কোড আনিয়ে পাসওয়ার্ড ও ইউজারনেম পরিবর্তন করুন।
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

        {!otpSent ? (
          /* Step 1: Input Email & New Credentials Form */
          <form onSubmit={handleSendOtp} className="space-y-4">
            {/* Custom Email Input */}
            <div>
              <label
                htmlFor="targetEmail"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Verification Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail size={15} />
                </span>
                <input
                  id="targetEmail"
                  type="email"
                  required
                  value={targetEmail}
                  onChange={(e) => setTargetEmail(e.target.value)}
                  placeholder="Enter any email address (e.g. yourname@gmail.com)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                You can write any email address here. The 6-digit confirmation code will be sent to this exact inbox.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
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
                    placeholder="Min 6 characters"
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
                  Confirm Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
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

            {!hasGmailPass && !hasResendKey && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-950">
                  <AlertTriangle size={14} className="text-amber-600 shrink-0" />
                  <span>ইমেইলে ওটিপি পাঠানোর নিয়ম:</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  আপনার জিমেইলে স্বয়ংক্রিয়ভাবে ওটিপি পৌঁছানোর জন্য নিচের <strong>&quot;Email Delivery Service&quot;</strong> সেকশনে আপনার Gmail ও একটি ১৬ অক্ষরের <strong>Google App Password</strong> একবার সেভ করে নিন।
                </p>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDirectSave}
                disabled={sendingOtp}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-xs font-semibold shadow-md transition-all disabled:opacity-50"
              >
                <Save size={15} />
                <span>Save Directly (কোনো ওটিপি ছাড়াই সরাসরি সেভ করুন)</span>
              </button>

              <button
                type="submit"
                disabled={sendingOtp}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 text-xs font-semibold shadow-md transition-all disabled:opacity-50"
              >
                <Send size={15} />
                <span>{sendingOtp ? "Sending Real Email..." : "Send Verification Code to Gmail"}</span>
              </button>
            </div>
          </form>
        ) : (
          /* Step 2: OTP Verification Form */
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100">
              <p className="text-xs text-indigo-900 font-semibold mb-1">
                Enter Verification Code from Email
              </p>
              <p className="text-[11px] text-indigo-700 mb-3">
                A 6-digit confirmation code was sent to <strong>{targetEmail}</strong>. Please check your inbox or spam folder.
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
                ← Change Email or Details
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Email Delivery / SMTP Configuration Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
            <Mail size={20} />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Email Delivery Service (Gmail SMTP / Resend)
            </h2>
            <p className="text-xs text-slate-500">
              Configure your email sender so verification codes can be dispatched to any recipient email address
            </p>
          </div>
        </div>

        {emailConfigMessage && (
          <div
            className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${
              emailConfigMessage.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {emailConfigMessage.type === "success" ? (
              <CheckCircle2 size={16} className="text-emerald-600" />
            ) : (
              <AlertTriangle size={16} className="text-rose-600" />
            )}
            <span>{emailConfigMessage.text}</span>
          </div>
        )}

        <form onSubmit={handleSaveEmailConfig} className="space-y-4">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="radio"
                name="emailProvider"
                value="gmail"
                checked={emailProvider === "gmail"}
                onChange={() => setEmailProvider("gmail")}
                className="text-indigo-600"
              />
              <span>Gmail SMTP (Free, Recommended)</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="radio"
                name="emailProvider"
                value="resend"
                checked={emailProvider === "resend"}
                onChange={() => setEmailProvider("resend")}
                className="text-indigo-600"
              />
              <span>Resend API</span>
            </label>
          </div>

          {emailProvider === "gmail" ? (
            <div className="space-y-4 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Gmail Address
                  </label>
                  <input
                    type="email"
                    value={gmailUser}
                    onChange={(e) => setGmailUser(e.target.value)}
                    placeholder="e.g. waqilhafiz333@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white focus:outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center justify-between">
                    <span>Gmail 16-Digit App Password</span>
                    {hasGmailPass && (
                      <span className="text-[10px] text-emerald-600 font-bold lowercase">
                        (Active ✓)
                      </span>
                    )}
                  </label>
                  <input
                    type="password"
                    value={gmailAppPassword}
                    onChange={(e) => setGmailAppPassword(e.target.value)}
                    placeholder={hasGmailPass ? "•••••••••••••••• (leave blank to keep)" : "16-letter App Password"}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white focus:outline-none focus:border-indigo-600 font-mono"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-950 space-y-1.5 leading-relaxed">
                <p className="font-bold flex items-center gap-1.5 text-indigo-900">
                  <HelpCircle size={14} className="text-indigo-600 shrink-0" />
                  <span>Google App Password বের করার ৩টি সহজ ধাপ (মাত্র ১ মিনিট):</span>
                </p>
                <p>
                  ১. প্রথমে আপনার গুগল একাউন্টের এই পেজে যান:{" "}
                  <a
                    href="https://myaccount.google.com/apppasswords"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 font-bold inline-flex items-center gap-0.5 hover:underline bg-white px-2 py-0.5 rounded border border-indigo-200"
                  >
                    Google App Passwords <ExternalLink size={11} />
                  </a>
                </p>
                <p>২. App name হিসেবে <strong>Portfolio</strong> লিখে <strong>Create</strong> চাপুন।</p>
                <p>
                  ৩. গুগল আপনাকে ১৬ অক্ষরের একটি কোড দেবে (যেমন: <code className="bg-white px-1.5 py-0.5 rounded font-mono border border-indigo-200">abcd efgh ijkl mnop</code>)। সেটা কপি করে উপরের <strong>&quot;GMAIL 16-DIGIT APP PASSWORD&quot;</strong> ঘরে বসিয়ে নিচে <strong>Save Email Settings</strong> চাপুন!
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center justify-between">
                  <span>Resend API Key</span>
                  {hasResendKey && (
                    <span className="text-[10px] text-emerald-600 font-bold lowercase">
                      (Active ✓)
                    </span>
                  )}
                </label>
                <input
                  type="password"
                  value={resendApiKey}
                  onChange={(e) => setResendApiKey(e.target.value)}
                  placeholder={hasResendKey ? "re_•••••••••••• (leave blank to keep)" : "re_123456789..."}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white focus:outline-none focus:border-indigo-600 font-mono"
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Get a free API key at <a href="https://resend.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-bold hover:underline">resend.com</a> (3,000 free emails/month).
              </p>
            </div>
          )}

          {/* Test recipient */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <input
              type="email"
              value={testRecipient}
              onChange={(e) => setTestRecipient(e.target.value)}
              placeholder="Test email address (optional)"
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-600 sm:w-64"
            />

            <button
              type="submit"
              disabled={savingEmailConfig}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold shadow-xs transition-all disabled:opacity-50"
            >
              <Save size={14} />
              <span>{savingEmailConfig ? "Saving & Testing..." : testRecipient ? "Save & Send Test Email" : "Save Email Settings"}</span>
            </button>
          </div>
        </form>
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
