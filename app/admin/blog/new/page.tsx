import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { BlogForm } from "@/components/admin/BlogForm";

export default async function NewBlogPostPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Add New Article</h1>
        <p className="text-xs text-slate-500 mt-1">
          Draft and publish an SEO &amp; AI-optimized blog article with instant Rank Math SERP preview.
        </p>
      </div>
      <BlogForm />
    </div>
  );
}
