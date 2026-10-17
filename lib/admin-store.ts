import fs from "fs";
import path from "path";
import os from "os";

export interface PageSeo {
  title: string;
  description: string;
  focusKeyword?: string;
  canonical?: string;
  robots?: string;
  ogImage?: string;
}

export interface SnippetSettings {
  googleVerification: string;
  googleAnalyticsId: string;
  headerScripts: string;
  footerScripts: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  category?: string;
  tags?: string[];
  author?: string;
  date?: string;
  coverImage?: string;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface AdminAuthData {
  username?: string;
  password?: string;
}

export interface AdminEmailConfig {
  provider?: "gmail" | "resend";
  gmailUser?: string;
  gmailAppPassword?: string;
  resendApiKey?: string;
}

export interface AdminStoreData {
  seo: Record<string, PageSeo>;
  snippets: SnippetSettings;
  blog: BlogPost[];
  auth?: AdminAuthData;
  emailConfig?: AdminEmailConfig;
}

const STORE_FILE = path.join(process.cwd(), "data", "admin-store.json");

// Default initial state
const defaultStoreData: AdminStoreData = {
  seo: {
    home: {
      title: "Sayed Waqilul Hafiz — SEO Expert & Digital Marketer",
      description:
        "Sayed Waqilul Hafiz is an SEO expert and digital marketer in Dhaka, Bangladesh. On-page, technical and off-page SEO, keyword research, AEO, GEO and AI search optimisation.",
      focusKeyword: "SEO expert",
      canonical: "https://www.wakilhafiz.com/",
      robots: "index, follow",
      ogImage: "https://www.wakilhafiz.com/opengraph-image",
    },
    services: {
      title: "SEO Services — Sayed Waqilul Hafiz",
      description:
        "On-page SEO, technical SEO, off-page SEO, keyword research, analytics and AEO/GEO/AI search services by Sayed Waqilul Hafiz.",
      focusKeyword: "SEO services",
      canonical: "https://www.wakilhafiz.com/services",
      robots: "index, follow",
      ogImage: "https://www.wakilhafiz.com/opengraph-image",
    },
    tools: {
      title: "Free SEO & AI-Search Tools — Sayed Waqilul Hafiz",
      description:
        "Interactive browser-based tools: Google SERP snippet preview with character limits and AI search readiness checklist for AEO/GEO.",
      focusKeyword: "free SEO tools",
      canonical: "https://www.wakilhafiz.com/tools",
      robots: "index, follow",
      ogImage: "https://www.wakilhafiz.com/opengraph-image",
    },
    experience: {
      title: "Professional Experience — Sayed Waqilul Hafiz",
      description:
        "Professional SEO experience of Sayed Waqilul Hafiz across ScaleUp Ads Agency, Intellec IT Ltd., and BizMappers Ltd.",
      focusKeyword: "SEO experience",
      canonical: "https://www.wakilhafiz.com/experience",
      robots: "index, follow",
      ogImage: "https://www.wakilhafiz.com/opengraph-image",
    },
    about: {
      title: "About Me — Sayed Waqilul Hafiz",
      description:
        "Learn about Sayed Waqilul Hafiz, SEO Expert & Digital Marketer based in Dhaka, Bangladesh. Education, courses, certifications and skills.",
      focusKeyword: "Sayed Waqilul Hafiz",
      canonical: "https://www.wakilhafiz.com/about",
      robots: "index, follow",
      ogImage: "https://www.wakilhafiz.com/opengraph-image",
    },
    contact: {
      title: "Contact Sayed Waqilul Hafiz — SEO Consultant",
      description:
        "Get in touch with Sayed Waqilul Hafiz for SEO audits, consulting, technical fixes, and organic growth strategies.",
      focusKeyword: "contact SEO expert",
      canonical: "https://www.wakilhafiz.com/contact",
      robots: "index, follow",
      ogImage: "https://www.wakilhafiz.com/opengraph-image",
    },
  },
  snippets: {
    googleVerification: "",
    googleAnalyticsId: "",
    headerScripts: "",
    footerScripts: "",
  },
  blog: [],
  auth: {
    username: "wakilhafiz",
    password: "Wakilhafiz534333@#",
  },
};

// Memory cache to accelerate serverless read operations
let memoryStoreCache: AdminStoreData | null = null;

// Read helper with Redis support if environment variables exist, falling back to local file
export async function getAdminStoreData(): Promise<AdminStoreData> {
  // If Upstash Redis is configured, fetch from Redis
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const { Redis } = await import("@upstash/redis");
      const redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      });
      const data = await redis.get<AdminStoreData>("portfolio_admin_store");
      if (data && typeof data === "object") {
        return {
          seo: { ...defaultStoreData.seo, ...(data.seo || {}) },
          snippets: { ...defaultStoreData.snippets, ...(data.snippets || {}) },
          blog: data.blog || [],
          auth: data.auth || defaultStoreData.auth,
        };
      }
    } catch (e) {
      console.warn("Upstash Redis get error, falling back to filesystem:", e);
    }
  }

  // Filesystem fallback
  try {
    if (fs.existsSync(STORE_FILE)) {
      const content = fs.readFileSync(STORE_FILE, "utf-8");
      const parsed = JSON.parse(content) as AdminStoreData;
      memoryStoreCache = {
        seo: { ...defaultStoreData.seo, ...(parsed.seo || {}) },
        snippets: { ...defaultStoreData.snippets, ...(parsed.snippets || {}) },
        blog: parsed.blog || [],
        auth: parsed.auth || defaultStoreData.auth,
      };
      return memoryStoreCache;
    }
  } catch (e) {
    console.warn("Error reading admin store file:", e);
  }

  return memoryStoreCache || defaultStoreData;
}

// Write helper
export async function saveAdminStoreData(data: AdminStoreData): Promise<boolean> {
  memoryStoreCache = data;

  // If Upstash Redis is configured, write to Redis
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const { Redis } = await import("@upstash/redis");
      const redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      });
      await redis.set("portfolio_admin_store", JSON.stringify(data));
    } catch (e) {
      console.warn("Upstash Redis set error:", e);
    }
  }

  // Write to filesystem (works in local dev & persistent environments)
  try {
    const dir = path.dirname(STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (e) {
    console.warn("Filesystem write error (expected on read-only serverless if Redis not set):", e);
    return true; // Still cached in memory for the lifecycle
  }
}

// Specific SEO helpers
export async function getPageSeo(pageKey: string): Promise<PageSeo> {
  const store = await getAdminStoreData();
  return store.seo[pageKey] || defaultStoreData.seo[pageKey] || defaultStoreData.seo.home;
}

export async function updatePageSeo(pageKey: string, seo: Partial<PageSeo>): Promise<PageSeo> {
  const store = await getAdminStoreData();
  const current = store.seo[pageKey] || defaultStoreData.seo[pageKey] || defaultStoreData.seo.home;
  const updated: PageSeo = { ...current, ...seo };
  store.seo[pageKey] = updated;
  await saveAdminStoreData(store);
  return updated;
}

// Snippets helpers
export async function getSnippetSettings(): Promise<SnippetSettings> {
  const store = await getAdminStoreData();
  return store.snippets || defaultStoreData.snippets;
}

export async function updateSnippetSettings(settings: Partial<SnippetSettings>): Promise<SnippetSettings> {
  const store = await getAdminStoreData();
  const updated: SnippetSettings = {
    ...store.snippets,
    ...settings,
  };
  store.snippets = updated;
  await saveAdminStoreData(store);
  return updated;
}

// Blog helpers
export async function getBlogPosts(onlyPublished: boolean = true): Promise<BlogPost[]> {
  const store = await getAdminStoreData();
  if (!onlyPublished) return store.blog;
  return store.blog.filter((post) => post.published);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const store = await getAdminStoreData();
  return store.blog.find((p) => p.slug === slug) || null;
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const store = await getAdminStoreData();
  return store.blog.find((p) => p.id === id) || null;
}

export async function saveBlogPost(postData: Partial<BlogPost> & { title: string; content: string }): Promise<BlogPost> {
  const store = await getAdminStoreData();
  const now = new Date();
  const formattedDate = now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const slug =
    postData.slug?.trim() ||
    postData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

  const id = postData.id || `post-${Date.now()}`;

  const existingIndex = store.blog.findIndex((p) => p.id === id || p.slug === slug);

  const post: BlogPost = {
    id,
    slug,
    title: postData.title,
    description: postData.description || postData.content.slice(0, 160).replace(/\n/g, " "),
    content: postData.content,
    category: postData.category || "SEO",
    tags: postData.tags || ["SEO"],
    author: postData.author || "Sayed Waqilul Hafiz",
    date: postData.date || formattedDate,
    coverImage: postData.coverImage || "",
    published: postData.published ?? true,
    seoTitle: postData.seoTitle || postData.title,
    seoDescription: postData.seoDescription || postData.description,
  };

  if (existingIndex >= 0) {
    store.blog[existingIndex] = { ...store.blog[existingIndex], ...post };
  } else {
    store.blog.unshift(post);
  }

  await saveAdminStoreData(store);
  return post;
}

export async function deleteBlogPost(idOrSlug: string): Promise<boolean> {
  const store = await getAdminStoreData();
  const initialLength = store.blog.length;
  store.blog = store.blog.filter((p) => p.id !== idOrSlug && p.slug !== idOrSlug);
  if (store.blog.length !== initialLength) {
    await saveAdminStoreData(store);
    return true;
  }
  return false;
}

// Credentials helpers
export async function getStoredAuthCredentials(): Promise<{ username: string; password: string }> {
  // Check /tmp first if running in serverless environment
  try {
    const tmpAuthFile = path.join(os.tmpdir(), "admin-auth.json");
    if (fs.existsSync(tmpAuthFile)) {
      const content = fs.readFileSync(tmpAuthFile, "utf-8");
      const parsed = JSON.parse(content);
      if (parsed.username && parsed.password) {
        return {
          username: parsed.username,
          password: parsed.password,
        };
      }
    }
  } catch {
    // ignore
  }

  const store = await getAdminStoreData();
  return {
    username: store.auth?.username || "admin",
    password: store.auth?.password || "seoexpert2026",
  };
}

export async function updateStoredAuthCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const cleanUsername = username.trim();
  const cleanPassword = password.trim();

  // Write to /tmp/admin-auth.json for serverless persistence
  try {
    const tmpAuthFile = path.join(os.tmpdir(), "admin-auth.json");
    fs.writeFileSync(
      tmpAuthFile,
      JSON.stringify({ username: cleanUsername, password: cleanPassword }, null, 2),
      "utf-8"
    );
  } catch (e) {
    console.warn("Could not write /tmp/admin-auth.json:", e);
  }

  const store = await getAdminStoreData();
  store.auth = {
    username: cleanUsername,
    password: cleanPassword,
  };
  return await saveAdminStoreData(store);
}

// Email Config helpers
export async function getStoredEmailConfig(): Promise<AdminEmailConfig> {
  // Check /tmp first for serverless updates
  try {
    const tmpEmailFile = path.join(os.tmpdir(), "admin-email-config.json");
    if (fs.existsSync(tmpEmailFile)) {
      const parsed = JSON.parse(fs.readFileSync(tmpEmailFile, "utf-8"));
      return {
        provider: parsed.provider || (process.env.GMAIL_USER ? "gmail" : "resend"),
        gmailUser: parsed.gmailUser || process.env.GMAIL_USER,
        gmailAppPassword: parsed.gmailAppPassword || process.env.GMAIL_APP_PASSWORD,
        resendApiKey: parsed.resendApiKey || process.env.RESEND_API_KEY,
      };
    }
  } catch {
    // ignore
  }

  const store = await getAdminStoreData();
  return {
    provider: store.emailConfig?.provider || (process.env.GMAIL_USER ? "gmail" : "resend"),
    gmailUser: store.emailConfig?.gmailUser || process.env.GMAIL_USER,
    gmailAppPassword: store.emailConfig?.gmailAppPassword || process.env.GMAIL_APP_PASSWORD,
    resendApiKey: store.emailConfig?.resendApiKey || process.env.RESEND_API_KEY,
  };
}

export async function updateStoredEmailConfig(
  config: Partial<AdminEmailConfig>
): Promise<AdminEmailConfig> {
  const current = await getStoredEmailConfig();
  const updated: AdminEmailConfig = {
    provider: config.provider || current.provider || "gmail",
    gmailUser: config.gmailUser !== undefined ? config.gmailUser.trim() : current.gmailUser,
    gmailAppPassword: config.gmailAppPassword !== undefined ? config.gmailAppPassword.trim() : current.gmailAppPassword,
    resendApiKey: config.resendApiKey !== undefined ? config.resendApiKey.trim() : current.resendApiKey,
  };

  // Write to /tmp/admin-email-config.json for serverless persistence
  try {
    const tmpEmailFile = path.join(os.tmpdir(), "admin-email-config.json");
    fs.writeFileSync(tmpEmailFile, JSON.stringify(updated, null, 2), "utf-8");
  } catch (e) {
    console.warn("Could not write /tmp/admin-email-config.json:", e);
  }

  const store = await getAdminStoreData();
  store.emailConfig = updated;
  await saveAdminStoreData(store);
  return updated;
}
