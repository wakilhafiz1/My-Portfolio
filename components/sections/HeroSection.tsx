import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { person } from "@/lib/data";
import portraitPhoto from "@/public/images/sayed.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-6 pb-16 sm:py-20 lg:py-24">
      {/* Pastel background glow */}
      <div className="glow-bg" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: text */}
          <div className="order-2 lg:order-1">
            {/* Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 border border-slate-200/90 shadow-[0_2px_8px_rgba(11,18,32,0.05)]">
                <span className="text-[13px] font-semibold text-slate-800">
                  SEO Expert
                </span>
              </div>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 border border-slate-200/90 shadow-[0_2px_8px_rgba(11,18,32,0.05)]">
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

            <p className="text-[17px] sm:text-[19px] text-slate-600 leading-[1.65] mb-8 max-w-xl">
              {person.heroParagraph}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="/cv.pdf"
                download="Sayed-Waqilul-Hafiz-CV.pdf"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-5 sm:px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:bg-slate-950 hover:text-white hover:border-slate-950 hover:shadow-md hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4 text-indigo-600 group-hover:text-white transition-colors" />
                Download CV
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center rounded-full border border-slate-200/90 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:bg-slate-950 hover:text-white hover:border-slate-950 hover:shadow-md hover:-translate-y-0.5"
              >
                Work with me
              </Link>
              <Link
                href="/experience"
                className="group inline-flex items-center rounded-full border border-slate-200/90 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:bg-slate-950 hover:text-white hover:border-slate-950 hover:shadow-md hover:-translate-y-0.5"
              >
                See my experience
              </Link>
            </div>
          </div>

          {/* Right: photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]">
              {/* Soft pastel backdrop card */}
              <div
                className="absolute inset-[6%_-6%_-4%_8%] rounded-[36px] bg-gradient-to-br from-[#E4E7FB] via-[#F1E8FB] 55% to-[#DDF4E8] rotate-3"
                aria-hidden="true"
              />
              {/* Foreground Photo Card */}
              <div className="relative aspect-[4/5.2] w-full rounded-[30px] overflow-hidden border-[6px] border-white shadow-[0_30px_60px_rgba(11,18,32,0.14)] bg-[#E9ECF3]">
                <Image
                  src={portraitPhoto}
                  alt="Sayed Waqilul Hafiz — SEO Expert and Digital Marketer, Dhaka, Bangladesh"
                  fill
                  sizes="(max-width: 640px) 340px, 430px"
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
