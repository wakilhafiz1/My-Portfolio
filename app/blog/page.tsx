import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/admin-store";
import { getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";
import { ArrowRight, Calendar, User, Tag, Sparkles } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export const metadata: Metadata = {
  title: "SEO, AEO & GEO Search Strategy Blog — Sayed Waqilul Hafiz",
  description:
    "Actionable organic search and AI optimization guides by Sayed Waqilul Hafiz. Master technical SEO audits, generative engine optimization, and search rankings.",
  keywords: [
    "Wakil Hafiz",
    "Sayed Waqilul Hafiz",
    "SEO Expert",
    "Technical SEO",
    "Digital Marketing",
    "Local SEO",
    "Ecommerce SEO",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    url: `${siteUrl}/blog`,
    title: "SEO, AEO & GEO Search Strategy Blog — Sayed Waqilul Hafiz",
    description:
      "Actionable organic search and AI optimization guides by Sayed Waqilul Hafiz. Master technical SEO audits, generative engine optimization, and search rankings.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO, AEO & GEO Search Strategy Blog — Sayed Waqilul Hafiz",
    description:
      "Actionable organic search and AI optimization guides by Sayed Waqilul Hafiz. Master technical SEO audits, generative engine optimization, and search rankings.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Sayed Waqilul Hafiz",
      alternateName: ["Wakil Hafiz", "Sayed Hafiz", "Waqil Hafiz"],
      jobTitle: ["SEO Expert", "SEO Specialist", "AI-Search Strategist"],
      url: `${siteUrl}/blog`,
    },
    {
      "@type": "Blog",
      name: "SEO Expert & AI Search Strategy Blog",
      url: `${siteUrl}/blog`,
      author: { "@id": `${siteUrl}/#person` },
      description:
        "Actionable organic search strategies, technical breakdowns, and algorithmic insights by Sayed Waqilul Hafiz (Wakil Hafiz) — SEO Expert and Technical SEO Specialist.",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog#webpage`,
      url: `${siteUrl}/blog`,
      name: "SEO, AEO & GEO Search Strategy Blog — Sayed Waqilul Hafiz",
      description:
        "Actionable organic search and AI optimization guides by Sayed Waqilul Hafiz. Master technical SEO audits, generative engine optimization, and search rankings.",
      isPartOf: { "@id": `${siteUrl}/#website` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        ],
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      ],
    },
  ],
};

export default async function BlogPage() {
  const adminPosts = await getBlogPosts(true);
  const mdxPosts = getMdxFiles("blog");

  // Merge admin posts and any mdx posts (avoiding duplicate slugs)
  const existingSlugs = new Set(adminPosts.map((p) => p.slug));
  const combinedPosts = [
    ...adminPosts,
    ...mdxPosts
      .filter((m) => !existingSlugs.has(m.slug))
      .map((m) => ({
        id: m.slug,
        slug: m.slug,
        title: m.title,
        description: m.description,
        content: m.content,
        category: "SEO",
        tags: ["SEO"],
        author: "Sayed Waqilul Hafiz",
        date: m.date || "Recent",
        published: true,
      })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl">
            <SectionLabel>Articles &amp; Research</SectionLabel>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              SEO Expert &amp; AI Search Strategy Blog
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Actionable organic search strategies, technical breakdowns, and algorithmic insights by Sayed Waqilul Hafiz (Wakil Hafiz) — SEO Expert and Technical SEO Specialist.
            </p>
          </div>

        {/* Articles List */}
        {combinedPosts.length === 0 ? (
          <div className="mt-16 text-center py-16 px-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 max-w-2xl mx-auto">
            <Sparkles size={36} className="mx-auto text-indigo-400 mb-3" />
            <h2 className="text-lg font-bold text-slate-800">New Articles Coming Soon</h2>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Our latest case studies and AI search optimization guides are currently in review and will be published shortly.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {combinedPosts.map((post) => (
              <article
                key={post.slug}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-xs hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div>
                  {/* Top meta strip */}
                  <div className="flex items-center justify-between gap-3 text-xs mb-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-100">
                      <Tag size={11} />
                      <span>{post.category || "AI Search"}</span>
                    </span>

                    <span className="flex items-center gap-1.5 text-slate-400 font-medium text-[11px]">
                      <Calendar size={12} />
                      <span>{post.date || "Recent"}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                {/* Footer strip */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center">
                      SW
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {post.author || "Sayed Waqilul Hafiz"}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  </>
);
}
