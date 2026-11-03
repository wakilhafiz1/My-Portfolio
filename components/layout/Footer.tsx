"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import { LinkedInIcon, FacebookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { person } from "@/lib/data";

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-slate-100 bg-white transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand & Profile Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-bold text-slate-900 transition-opacity hover:opacity-85"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white text-[13px] font-extrabold tracking-normal">
                WH
              </span>
              <span className="text-lg font-bold text-slate-950">
                {person.name}
              </span>
            </Link>

            <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-sm">
              {person.title} specializing in technical, on-page, and off-page SEO, plus AEO & GEO search optimization.
            </p>

            <div className="space-y-2 pt-1 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-indigo-600 shrink-0" />
                <span>{person.location} ({person.timezone})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-slate-600 font-medium">Available for freelance projects & full-time roles</span>
              </div>
            </div>

            {/* Social Profile Icon Buttons */}
            <div className="pt-2 flex items-center gap-2.5 flex-wrap">
              <a
                href={person.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-emerald-600 shadow-2xs hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:-translate-y-0.5 transition-all duration-200"
              >
                <WhatsAppIcon size={18} />
              </a>

              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="View LinkedIn Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 shadow-2xs hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                <LinkedInIcon size={18} />
              </a>

              <a
                href={person.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="View Facebook Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 shadow-2xs hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FacebookIcon size={18} />
              </a>

              <a
                href={`mailto:${person.email}`}
                aria-label="Email"
                title="Send an Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 shadow-2xs hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail size={17} />
              </a>

              <a
                href={`tel:${person.phone}`}
                aria-label="Phone"
                title="Call Phone Number"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 shadow-2xs hover:bg-slate-900 hover:text-white hover:border-slate-900 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Phone size={17} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3">
            <b className="text-sm font-bold uppercase tracking-wider text-slate-900 block mb-4">
              Navigation
            </b>
            <nav className="flex flex-col gap-2.5" aria-label="Footer Navigation">
              <Link href="/" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Home
              </Link>
              <Link href="/services" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Services
              </Link>
              <Link href="/about" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                About Me
              </Link>
              <Link href="/experience" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Experience
              </Link>
              <Link href="/case-studies" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Case Studies
              </Link>
              <Link href="/blog" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Blog
              </Link>
              <Link href="/tools" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Free Tools
              </Link>
              <Link href="/seo-expert-in-bangladesh" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                SEO Expert in Bangladesh
              </Link>
              <Link href="/contact" className="text-sm text-slate-600 hover:text-indigo-600 hover:translate-x-0.5 transition-all">
                Contact
              </Link>
            </nav>
          </div>

          {/* Col 3: Direct Contact (4 cols) */}
          <div className="lg:col-span-4">
            <b className="text-sm font-bold uppercase tracking-wider text-slate-900 block mb-4">
              Contact & Reach
            </b>
            <div className="space-y-3">
              {/* Email */}
              <a
                href={`mailto:${person.email}`}
                className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 transition-all hover:bg-indigo-50/60 hover:border-indigo-200"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200/80 text-indigo-600 shadow-2xs group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Mail size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Email
                  </span>
                  <span className="block text-sm font-semibold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                    {person.email}
                  </span>
                </div>
              </a>

              {/* Contact Number */}
              <a
                href={`tel:${person.phone}`}
                className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 transition-all hover:bg-indigo-50/60 hover:border-indigo-200"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200/80 text-indigo-600 shadow-2xs group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Phone size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Contact Number
                  </span>
                  <span className="block text-sm font-semibold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                    {person.phoneDisplay || person.phone}
                  </span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={person.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-2.5 transition-all hover:bg-emerald-50 hover:border-emerald-300"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-emerald-200/80 text-emerald-600 shadow-2xs group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <WhatsAppIcon size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="block text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
                      WhatsApp
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      Chat Now
                    </span>
                  </div>
                  <span className="block text-sm font-semibold text-slate-800 truncate group-hover:text-emerald-700 transition-colors">
                    {person.phoneDisplay || person.phone}
                  </span>
                </div>
                <ArrowUpRight size={15} className="text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mr-1" />
              </a>

              {/* Send message link */}
              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  <Send size={13} />
                  <span>Send a message via Contact Form</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} {person.name}. All rights reserved.</p>

          {/* Legal / Policy Links */}
          <div className="flex items-center gap-4 text-xs">
            <Link
              href="/privacy-policy"
              className="text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-300" aria-hidden="true">•</span>
            <Link
              href="/terms-and-conditions"
              className="text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>

          <p className="flex items-center gap-2">
            <span>Built for high performance, SEO &amp; AEO optimization.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
