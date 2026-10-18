import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/admin-store";
import { getMdxBySlug, getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";
import { ArrowLeft, Calendar, User, Tag, ArrowRight, CheckCircle2 } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";

export async function generateStaticParams() {
  const adminPosts = await getBlogPosts(true);
  const mdxPosts = getMdxFiles("blog");

  const slugs = new Set([
    ...adminPosts.map((p) => p.slug),
    ...mdxPosts.map((p) => p.slug),
  ]);

  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const adminPost = await getBlogPostBySlug(slug);
  const mdxPost = !adminPost ? getMdxBySlug("blog", slug) : null;

  const item = adminPost || mdxPost;
  if (!item) return { title: "Article Not Found" };

  const calibratedTitles: Record<string, string> = {
    "aeo-geo-future-of-seo":
      "AEO & GEO: The Future of SEO in AI Search — By Wakil Hafiz",
    "technical-seo-audit-checklist":
      "Technical SEO Audit Checklist 2026 — Sayed Waqilul Hafiz",
  };

  const calibratedDescriptions: Record<string, string> = {
    "aeo-geo-future-of-seo":
      "Learn how Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) are shaping the future of organic search, AI overviews, and citations.",
    "technical-seo-audit-checklist":
      "Master your technical SEO audit with this 2026 checklist covering crawlability, indexation hurdles, schema markup, and Core Web Vitals by Sayed Waqilul Hafiz.",
  };

  const title =
    calibratedTitles[slug] ||
    ("seoTitle" in item && item.seoTitle) ||
    item.title;
  const description =
    calibratedDescriptions[slug] ||
    ("seoDescription" in item && item.seoDescription) ||
    item.description;

  return {
    title,
    description,
    keywords: [
      "Wakil Hafiz",
      "Sayed Waqilul Hafiz",
      "SEO Expert",
      "Technical SEO",
      "Digital Marketing",
      "Local SEO",
      "Ecommerce SEO",
    ],
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      url: `${siteUrl}/blog/${slug}`,
      title,
      description,
      siteName: "Sayed Waqilul Hafiz",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const adminPost = await getBlogPostBySlug(slug);
  const mdxPost = !adminPost ? getMdxBySlug("blog", slug) : null;

  const item = adminPost || (mdxPost ? {
    id: mdxPost.slug,
    slug: mdxPost.slug,
    title: mdxPost.title,
    description: mdxPost.description,
    content: mdxPost.content,
    category: "SEO",
    tags: ["SEO"],
    author: "Sayed Waqilul Hafiz",
    date: mdxPost.date || "Recent",
    published: true,
  } : null);

  if (!item) {
    notFound();
  }

  // Schema.org BlogPosting metadata
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${siteUrl}/blog/${item.slug}#article`,
        headline: item.title,
        description: item.description,
        image: [`${siteUrl}/opengraph-image`],
        datePublished: "2026-01-15T09:00:00+06:00",
        dateModified: "2026-03-01T12:00:00+06:00",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteUrl}/blog/${item.slug}`,
        },
        author: {
          "@type": "Person",
          name: item.author || "Sayed Waqilul Hafiz",
          alternateName: ["Wakil Hafiz", "Sayed Hafiz"],
          jobTitle: ["Top SEO Expert", "Technical SEO Specialist", "AI-Search Strategist"],
          url: siteUrl,
        },
        publisher: {
          "@type": "Person",
          name: "Sayed Waqilul Hafiz",
          alternateName: ["Wakil Hafiz", "Sayed Hafiz"],
          jobTitle: ["Top SEO Expert", "Technical SEO Specialist", "AI-Search Strategist"],
          url: siteUrl,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: item.title, item: `${siteUrl}/blog/${item.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="bg-white py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-wider mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to All Articles</span>
        </Link>

        {/* Header Strip */}
        <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-100">
            <Tag size={11} />
            <span>{item.category || "AI Search"}</span>
          </span>

          <span className="flex items-center gap-1.5 text-slate-400 font-medium text-[11px]">
            <Calendar size={12} />
            <span>{item.date || "Recent"}</span>
          </span>

          <span className="flex items-center gap-1.5 text-slate-400 font-medium text-[11px]">
            <User size={12} />
            <span>{item.author || "Sayed Waqilul Hafiz"}</span>
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
          {item.title}
        </h1>

        {/* Excerpt callout */}
        {item.description && (
          <p className="mt-6 p-5 rounded-2xl bg-slate-50 border-l-4 border-indigo-600 text-slate-700 text-base leading-relaxed font-medium">
            {item.description}
          </p>
        )}

        {/* Body Content */}
        <div className="mt-10 prose prose-slate max-w-none text-slate-700 leading-relaxed font-sans text-base space-y-5">
          {item.content.split("\n\n").map((block, idx) => {
            const trimmed = block.trim();
            if (!trimmed) return null;

            // Heading 2
            if (trimmed.startsWith("## ")) {
              return (
                <h2
                  key={idx}
                  className="text-2xl font-bold text-slate-900 pt-6 pb-2 border-b border-slate-100 mt-8"
                >
                  {trimmed.replace(/^##\s+/, "")}
                </h2>
              );
            }

            // Heading 3
            if (trimmed.startsWith("### ")) {
              return (
                <h3 key={idx} className="text-xl font-bold text-slate-900 pt-4 pb-1 mt-6">
                  {trimmed.replace(/^###\s+/, "")}
                </h3>
              );
            }

            // Unordered list
            if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
              const items = trimmed.split("\n").filter((l) => l.trim().startsWith("- ") || l.trim().startsWith("* "));
              return (
                <ul key={idx} className="space-y-2 my-4 list-disc pl-5">
                  {items.map((line, i) => (
                    <li key={i} className="text-slate-700 leading-relaxed">
                      {line.replace(/^[-*]\s+/, "")}
                    </li>
                  ))}
                </ul>
              );
            }

            // Numbered list
            if (/^\d+\.\s/.test(trimmed)) {
              const items = trimmed.split("\n").filter((l) => /^\d+\.\s/.test(l.trim()));
              return (
                <ol key={idx} className="space-y-2 my-4 list-decimal pl-5">
                  {items.map((line, i) => (
                    <li key={i} className="text-slate-700 leading-relaxed">
                      {line.replace(/^\d+\.\s+/, "")}
                    </li>
                  ))}
                </ol>
              );
            }

            // Blockquote
            if (trimmed.startsWith("> ")) {
              return (
                <blockquote
                  key={idx}
                  className="pl-4 py-2 border-l-4 border-indigo-300 italic text-slate-600 my-4"
                >
                  {trimmed.replace(/^>\s+/, "")}
                </blockquote>
              );
            }

            // Regular paragraph
            return (
              <p key={idx} className="leading-relaxed text-slate-700">
                {trimmed}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="mt-12 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
              Topics:
            </span>
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Author Bio Box */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="h-14 w-14 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center shrink-0">
            SW
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Written by Sayed Waqilul Hafiz
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Professional SEO Expert &amp; AI Search (AEO / GEO) Strategist. Helping businesses scale organic search traffic and win AI citations across Google, Perplexity, and ChatGPT.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 text-white px-4 py-2 text-xs font-semibold hover:bg-slate-800 transition-all shrink-0"
          >
            <span>Work With Me</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}
