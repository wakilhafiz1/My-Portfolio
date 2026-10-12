import Image from "next/image";
import Link from "next/link";
import { person } from "@/lib/data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: text */}
          <div className="order-2 lg:order-1">
            {/* Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 border border-slate-100">
              <span
                className="h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-slate-700">
                {person.currentRole}
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 mb-6">
              SEO that wins in Google{" "}
              <span className="text-indigo-600">and in AI answers.</span>
            </h1>

            <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-lg">
              {person.heroParagraph}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
              >
                Work with me
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
              >
                See my experience
              </Link>
            </div>
          </div>

          {/* Right: photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Tilted gradient blob behind photo */}
              <div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-100 via-purple-50 to-emerald-100 rotate-3 opacity-70"
                aria-hidden="true"
              />
              <div className="relative w-72 sm:w-80 lg:w-[340px] aspect-[2/3] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/images/sayed.jpg"
                  alt="Sayed Waqilul Hafiz — SEO Expert and Digital Marketer, Dhaka, Bangladesh"
                  fill
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 340px"
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
