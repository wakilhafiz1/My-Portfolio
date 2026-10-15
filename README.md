# Sayed Waqilul Hafiz — SEO Expert & Digital Marketer Portfolio

A modern, production-ready, server-side rendered (SSR) personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router, Server Components by default, SSR)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Inter font via `next/font`
- **Icons**: `lucide-react`
- **Forms & Validation**: Zod
- **Email Service**: Resend
- **Rate Limiting**: In-memory sliding window fallback + optional Upstash Redis
- **Security**: Honeypot bot protection, sanitization, optional Cloudflare Turnstile CAPTCHA

---

## 🛠️ Local Development Setup

1. **Clone & Navigate:**
   ```bash
   cd sayed-portfolio
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Add your Resend API credentials:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
   CONTACT_TO_EMAIL=waqilhafiz333@gmail.com
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Environment Variables Guide

| Variable | Description | Required |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Resend API key for contact form emails | **Yes** (in production) |
| `CONTACT_TO_EMAIL` | Destination email (default: `waqilhafiz333@gmail.com`) | **Yes** |
| `CONTACT_FROM_EMAIL` | Verified sending sender (e.g., `contact@yourdomain.com`) | **Yes** |
| `NEXT_PUBLIC_SITE_URL` | Canonical production site URL | **Yes** |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL for distributed rate limiting | *Optional* |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST Token | *Optional* |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public site key | *Optional* |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key | *Optional* |

---

## 📝 How to Add Case Studies & Blog Posts (MDX)

Both **Case Studies** and the **Blog** are scaffolded using a markdown-driven architecture in `/content`. 
By default, both sections are hidden from the navigation and sitemap to preserve crawl budget until content is created.

### 1. Adding a Case Study
Create a new file in `content/case-studies/<slug>.md` (e.g. `content/case-studies/ecommerce-organic-boost.md`):

```markdown
---
title: "How We Increased Organic Traffic by 140% in 5 Months"
description: "A comprehensive technical SEO audit and internal link re-architecture for a Shopify store."
date: "March 2026"
---

## The Challenge
Detailed breakdown of technical debt, indexing blockers, and competitor gap...

## The Solution
- Canonical fixes
- Semantic entity markup
- Keyword mapping
```

Once saved, the `/case-studies` listing page and `/case-studies/ecommerce-organic-boost` route will automatically render and become indexed in `sitemap.xml`.

### 2. Adding a Blog Post
Create a new file in `content/blog/<slug>.md` (e.g. `content/blog/generative-engine-optimization-guide.md`):

```markdown
---
title: "The Practical Guide to Generative Engine Optimization (GEO)"
description: "How to structure website content to be selected and cited by AI engines like Perplexity, ChatGPT, and Google AI Overviews."
date: "April 2026"
---

## Introduction to GEO
Writing for LLMs requires consistent entity naming, verifiable statistics...
```

---

## 🌐 Google Search Console Verification

To verify site ownership in Google Search Console:
1. **DNS TXT Record (Recommended)**: Add the `google-site-verification=...` TXT record at your domain registrar.
2. **HTML Tag**: Add the verification token in `app/layout.tsx` metadata:
   ```ts
   verification: {
     google: "your-verification-code",
   }
   ```

---

## 🚀 Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project into [Vercel](https://vercel.com/new).
3. In **Project Settings > Environment Variables**, add:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (set to your custom domain, e.g., `https://www.wakilhafiz.com`)
4. Click **Deploy**. Vercel will automatically generate preview URLs and assign your production domain.
