"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { person } from "@/lib/data";
import portraitPhoto from "@/public/images/sayed.jpg";

interface HeroSectionProps {
  imageAlt?: string;
}

export function HeroSection({ imageAlt }: HeroSectionProps = {}) {
  const [hoveredBtn, setHoveredBtn] = useState<"cv" | "work" | "exp" | null>(null);
  const activeBtn = hoveredBtn || "work";

  return (
    <section className="relative overflow-hidden bg-white pt-6 pb-16 sm:py-20 lg:py-24">
      {/* Pastel background glow */}
      <div className="glow-bg" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center lg:items-stretch">
          {/* Left: text */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 border border-slate-200/90 shadow-[0_2px_8px_rgba(11,18,32,0.05)] transition-all duration-200 hover:border-slate-300 hover:shadow-sm cursor-default">
                <span className="text-[13px] font-semibold text-slate-800">
                  SEO Expert &amp; AI-Search Strategist
                </span>
              </div>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 border border-slate-200/90 shadow-[0_2px_8px_rgba(11,18,32,0.05)] transition-all duration-200 hover:border-slate-300 hover:shadow-sm cursor-default">
                <span
                  className="h-2 w-2 rounded-full bg-[#0E9F6E] shadow-[0_0_0_4px_#D3F3E6]"
                  aria-hidden="true"
                />
                <span className="text-[13px] font-semibold text-slate-800">
                  Open to Remote / Hybrid / Onsite Roles
                </span>
              </div>
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-6">
              SEO that wins in<br />
              Google <span className="hero-gradient-text">and in AI<br />answers.</span>
            </h1>

            <p className="text-[17px] sm:text-[19px] text-slate-600 leading-[1.65] mb-8 max-w-xl text-justify [text-align-last:left]">
              {person.heroParagraph}
            </p>

            {/* Interactive Hero Buttons Row */}
            <div
              className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3"
              onMouseLeave={() => setHoveredBtn(null)}
            >
              <a
                href="/sayed-waqilul-hafiz-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredBtn("cv")}
                className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  activeBtn === "cv"
                    ? "bg-slate-950 text-white shadow-md border border-slate-950"
                    : "border border-slate-200/90 bg-white text-slate-800 shadow-xs hover:border-slate-300"
                } ${hoveredBtn === "cv" ? "-translate-y-0.5" : "translate-y-0"}`}
              >
                <Download
                  className={`h-4 w-4 transition-colors ${
                    activeBtn === "cv" ? "text-white" : "text-indigo-600"
                  }`}
                />
                Get My Resume
              </a>
              <Link
                href="/contact"
                onMouseEnter={() => setHoveredBtn("work")}
                className={`inline-flex items-center rounded-full px-4 sm:px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  activeBtn === "work"
                    ? "bg-slate-950 text-white shadow-md border border-slate-950"
                    : "border border-slate-200/90 bg-white text-slate-800 shadow-xs hover:border-slate-300"
                } ${hoveredBtn === "work" ? "-translate-y-0.5" : "translate-y-0"}`}
              >
                Work With Me
              </Link>
              <Link
                href="/experience"
                onMouseEnter={() => setHoveredBtn("exp")}
                className={`inline-flex items-center rounded-full px-4 sm:px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  activeBtn === "exp"
                    ? "bg-slate-950 text-white shadow-md border border-slate-950"
                    : "border border-slate-200/90 bg-white text-slate-800 shadow-xs hover:border-slate-300"
                } ${hoveredBtn === "exp" ? "-translate-y-0.5" : "translate-y-0"}`}
              >
                See My Experience
              </Link>
            </div>
          </div>

          {/* Right: photo */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end lg:h-full">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[410px] lg:h-full flex flex-col">
              {/* Photo Card */}
              <div className="relative aspect-[4/5] lg:aspect-[4/4.6] w-full lg:h-full rounded-[28px] overflow-hidden border-[6px] border-white dark:border-slate-800 shadow-[0_25px_50px_-12px_rgba(11,18,32,0.14)] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] bg-[#E9ECF3] dark:bg-slate-800 transition-all duration-300">
                <Image
                  src={portraitPhoto}
                  alt={imageAlt || "Sayed Waqilul Hafiz (Wakil Hafiz) — SEO & AI-Search Strategist in Dhaka, Bangladesh"}
                  fill
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 380px, 420px"
                  priority
                  className="object-cover object-[50%_10%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
