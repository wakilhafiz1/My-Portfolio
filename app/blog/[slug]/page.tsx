import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMdxBySlug, getMdxFiles } from "@/lib/content";
import { SectionLabel } from "@/components/ui";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const all = getMdxFiles("blog");
  return all.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getMdxBySlug("blog", slug);
  if (!item) return { title: "Article Not Found" };

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getMdxBySlug("blog", slug);

  if (!item) {
    notFound();
  }

  return (
    <article className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-wider mb-6 inline-block"
        >
          ← Back to Blog
        </Link>
        <SectionLabel>Article</SectionLabel>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {item.title}
        </h1>
        {item.date && (
          <p className="mt-2 text-xs font-medium text-slate-400">{item.date}</p>
        )}
        <div className="mt-8 prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
          {item.content}
        </div>
      </div>
    </article>
  );
}
