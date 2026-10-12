import fs from "fs";
import path from "path";

export interface MdxItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string;
}

const contentDir = path.join(process.cwd(), "content");

export function getMdxFiles(folder: "case-studies" | "blog"): MdxItem[] {
  const dirPath = path.join(contentDir, folder);
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  return files.map((filename) => {
    const slug = filename.replace(/\.(md|mdx)$/, "");
    const fullPath = path.join(dirPath, filename);
    const raw = fs.readFileSync(fullPath, "utf-8");

    // Simple metadata frontmatter parsing without bulky dependencies
    let title = slug.replace(/-/g, " ");
    let description = "";
    let date = "";
    let body = raw;

    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (match) {
      const frontmatter = match[1];
      body = match[2];

      const titleMatch = frontmatter.match(/title:\s*["']?(.*?)["']?$/m);
      if (titleMatch) title = titleMatch[1];

      const descMatch = frontmatter.match(/description:\s*["']?(.*?)["']?$/m);
      if (descMatch) description = descMatch[1];

      const dateMatch = frontmatter.match(/date:\s*["']?(.*?)["']?$/m);
      if (dateMatch) date = dateMatch[1];
    }

    return {
      slug,
      title,
      description,
      date,
      content: body,
    };
  });
}

export function getMdxBySlug(folder: "case-studies" | "blog", slug: string): MdxItem | null {
  const all = getMdxFiles(folder);
  return all.find((item) => item.slug === slug) || null;
}
