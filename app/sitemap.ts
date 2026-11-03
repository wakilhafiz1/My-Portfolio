import { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/admin-store";
import { getMdxFiles } from "@/lib/content";
import { caseStudiesList } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.wakilhafiz.com";
  const now = new Date();

  // Core static routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/seo-expert-in-bangladesh`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/tools`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/experience`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Case Studies
  routes.push({
    url: `${siteUrl}/case-studies`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  });

  caseStudiesList.forEach((cs) => {
    routes.push({
      url: `${siteUrl}/case-studies/${cs.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  const mdxCaseStudies = getMdxFiles("case-studies");
  mdxCaseStudies.forEach((cs) => {
    if (!caseStudiesList.some((c) => c.slug === cs.slug)) {
      routes.push({
        url: `${siteUrl}/case-studies/${cs.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  });

  // Dynamic Blog Posts from Admin CMS
  try {
    const publishedBlogPosts = await getBlogPosts(true);
    publishedBlogPosts.forEach((post) => {
      routes.push({
        url: `${siteUrl}/blog/${post.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.75,
      });
    });
  } catch (err) {
    console.error("Error generating blog sitemap:", err);
  }

  return routes;
}
