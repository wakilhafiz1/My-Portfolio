import Image from "next/image";
import Link from "next/link";
import portraitPhoto from "@/public/images/sayed.jpg";
import { getMediaAlt } from "@/lib/admin-store";

export async function ClosingCta() {
  const ctaAlt = await getMediaAlt(
    "closing-cta-avatar",
    "Sayed Waqilul Hafiz (Wakil Hafiz) — Organic Search Growth Consultant"
  );

  return (
    <section className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 border border-slate-100 px-6 sm:px-8 py-10 sm:py-12 text-center">
          {/* Round avatar */}
          <div className="mx-auto mb-5 h-16 w-16 overflow-hidden rounded-full ring-2 ring-white shadow-md">
            <Image
              src={portraitPhoto}
              alt={ctaAlt}
              width={64}
              height={64}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Need more organic search traffic?
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Work with SEO Expert Sayed Waqilul Hafiz (Wakil Hafiz) to diagnose crawl bottlenecks, dominate high-intent keywords, and unlock sustainable organic revenue.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
          >
            Claim Free Audit
          </Link>
        </div>
      </div>
    </section>
  );
}
