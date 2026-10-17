import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getBlogPostById } from "@/lib/admin-store";
import { BlogForm } from "@/components/admin/BlogForm";
import { ArrowLeft, AlertCircle } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditBlogPostPage({ params }: Props) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const post = await getBlogPostById(id);

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-4">
        <div className="inline-flex p-3 rounded-full bg-rose-50 text-rose-600 mb-2">
          <AlertCircle size={28} />
        </div>
        <h1 className="text-xl font-bold text-slate-900">Article Not Found</h1>
        <p className="text-xs text-slate-500">
          The article you are trying to edit (ID: <code className="font-mono">{id}</code>) does not exist or has been deleted.
        </p>
        <div>
          <Link
            href="/admin/blog"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 text-white px-4 py-2 text-xs font-semibold hover:bg-slate-800 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Edit Article</h1>
        <p className="text-xs text-slate-500 mt-1">
          Update article content, metadata, and SERP snippet settings.
        </p>
      </div>
      <BlogForm initialData={post} isEditing />
    </div>
  );
}
