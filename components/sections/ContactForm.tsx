"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "SEO audit",
  "On-page SEO",
  "Technical SEO",
  "Keyword research",
  "AEO / GEO",
  "Other",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setStatus({ type: "error", message: "Please enter your name." });
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setStatus({ type: "error", message: "Please enter a message of at least 10 characters." });
      return;
    }

    setLoading(true);
    setStatus({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          website: website || undefined,
          services: selectedServices,
          message,
          honeypot,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully. I'll get back to you shortly.",
      });

      // Reset form fields
      setName("");
      setEmail("");
      setWebsite("");
      setSelectedServices([]);
      setMessage("");
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setStatus({
        type: "error",
        message: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#E4E8F2] bg-white p-7 sm:p-8 shadow-xs">
      <h3 className="text-xl font-bold text-slate-900">Send a message</h3>
      <p className="mt-1 text-sm text-slate-500">
        Fill this in and I will get back to you with an initial review.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {/* Honeypot field (hidden from screen, catches bots) */}
        <input
          type="text"
          name="website_url_hp"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Your email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-site" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Website <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            id="contact-site"
            type="url"
            placeholder="https://example.com"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            What do you need help with?
          </label>
          <div className="flex flex-wrap gap-2">
            {SERVICE_OPTIONS.map((svc) => {
              const active = selectedServices.includes(svc);
              return (
                <button
                  type="button"
                  key={svc}
                  onClick={() => toggleService(svc)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-[#E4E8F2] hover:bg-slate-50"
                  }`}
                  aria-pressed={active}
                >
                  {svc}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Your message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Tell me about your website, your goal and anything you have already tried."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E4E8F2] px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-colors disabled:opacity-60 cursor-pointer"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          Send message
        </button>

        {/* Live Status Message */}
        <div
          role="status"
          aria-live="polite"
          className={`text-sm font-medium mt-2 ${
            status.type === "error"
              ? "text-orange-600"
              : status.type === "success"
              ? "text-emerald-600"
              : "text-transparent"
          }`}
        >
          {status.message}
        </div>
      </form>
    </div>
  );
}
