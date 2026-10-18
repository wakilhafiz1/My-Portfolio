"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, Copy, Check } from "lucide-react";
import { LinkedInIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { person } from "@/lib/data";
import portraitPhoto from "@/public/images/sayed.jpg";

interface ContactInfoProps {
  imageAlt?: string;
}

export function ContactInfo({ imageAlt }: ContactInfoProps = {}) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback
    }
  };

  return (
    <div className="space-y-8">
      {/* Bio Header */}
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full border-4 border-white shadow-md bg-slate-100">
          <Image
            src={portraitPhoto}
            alt={imageAlt || `${person.name} (Wakil Hafiz) — SEO & AI-Search Strategist Contact Avatar`}
            fill
            sizes="80px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <b className="text-xl font-bold text-slate-900 block leading-tight">{person.name}</b>
          <span className="text-sm font-medium text-slate-500 block mt-0.5">{person.title}</span>
          <span className="text-xs text-slate-400 block mt-0.5">{person.location} · {person.timezone}</span>
        </div>
      </div>

      {/* Social / Email Cards */}
      <div className="space-y-3">
        <a
          href={`mailto:${person.email}`}
          className="flex items-center gap-4 rounded-2xl border border-[#E4E8F2] bg-white p-4.5 shadow-xs hover:border-indigo-200 hover:-translate-y-0.5 transition-all group"
        >
          <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Mail size={20} />
          </div>
          <div>
            <small className="block text-xs text-slate-400 font-medium">Email</small>
            <b className="text-sm font-bold text-slate-900 break-all">{person.email}</b>
          </div>
        </a>

        <a
          href={person.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-2xl border border-[#E4E8F2] bg-white p-4.5 shadow-xs hover:border-indigo-200 hover:-translate-y-0.5 transition-all group"
        >
          <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <LinkedInIcon size={20} />
          </div>
          <div>
            <small className="block text-xs text-slate-400 font-medium">LinkedIn</small>
            <b className="text-sm font-bold text-slate-900">linkedin.com/in/sayed-waqilul</b>
          </div>
        </a>

        <a
          href={person.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-2xl border border-[#E4E8F2] bg-white p-4.5 shadow-xs hover:border-indigo-200 hover:-translate-y-0.5 transition-all group"
        >
          <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <FacebookIcon size={20} />
          </div>
          <div>
            <small className="block text-xs text-slate-400 font-medium">Facebook</small>
            <b className="text-sm font-bold text-slate-900">Facebook profile</b>
          </div>
        </a>
      </div>

      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex items-center gap-2 rounded-full border border-[#E4E8F2] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={14} className="text-emerald-600" />
            <span>Copied ✓</span>
          </>
        ) : (
          <>
            <Copy size={14} />
            <span>Copy email</span>
          </>
        )}
      </button>

      {/* What to include */}
      <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">What to include</h3>
        <ul className="mt-4 space-y-2.5">
          {[
            "Your website address",
            "Your main goal, such as more leads or sales",
            "Competitors you want to beat",
            "What you have already tried",
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <span className="text-emerald-600 font-bold mr-2">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* What happens next */}
      <div className="rounded-2xl border border-[#E4E8F2] bg-white p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">What happens next</h3>
        <ol className="mt-4 divide-y divide-[#E4E8F2]">
          {[
            {
              title: "You send the details",
              desc: "Your site, your goals and what you need.",
            },
            {
              title: "I review your website",
              desc: "A first look at the main SEO issues and chances.",
            },
            {
              title: "We agree a plan",
              desc: "Clear priorities, so you know what to do first.",
            },
          ].map((step, idx) => (
            <li key={idx} className="py-3.5 flex items-start gap-3.5 first:pt-0 last:pb-0">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                {idx + 1}
              </span>
              <div>
                <b className="text-sm font-bold text-slate-900 block">{step.title}</b>
                <span className="text-xs text-slate-500 mt-0.5 block">{step.desc}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
