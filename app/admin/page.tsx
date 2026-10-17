import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminStoreData } from "@/lib/admin-store";
import {
  Search,
  FileText,
  Code2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  PlusCircle,
  ExternalLink,
  Sparkles,
  Shield,
  KeyRound,
  Image as ImageIcon,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const store = await getAdminStoreData();
  const pageCount = Object.keys(store.seo).length;
  const blogCount = store.blog.length;
  const publishedBlogCount = store.blog.filter((b) => b.published).length;
  const hasGsc = Boolean(store.snippets.googleVerification?.trim());
  const hasGa = Boolean(store.snippets.googleAnalyticsId?.trim());

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-300 mb-4">
            <Sparkles size={12} />
            <span>SEO Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, Sayed!
          </h1>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl leading-relaxed">
            Manage your Google Search Console verification, update On-Page SEO for every page, and publish new articles to dominate AI answers and search results.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/admin/seo"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-xs font-semibold shadow-md transition-all"
            >
              <Search size={14} />
              <span>Manage On-Page SEO</span>
            </Link>
            <Link
              href="/admin/media"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 px-4 py-2 text-xs font-semibold transition-all"
            >
              <ImageIcon size={14} />
              <span>Media &amp; Images SEO</span>
            </Link>
            <Link
              href="/admin/blog/new"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 px-4 py-2 text-xs font-semibold transition-all"
            >
              <PlusCircle size={14} />
              <span>Publish New Blog Post</span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-2 transition-colors ml-auto"
            >
              <span>View Live Website</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* On-Page SEO Pages */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pages Managed
            </span>
            <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Search size={16} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{pageCount} Pages</p>
          <p className="text-xs text-slate-500 mt-1">SEO Title &amp; Meta customizable</p>
          <Link
            href="/admin/seo"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            <span>Edit SEO</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Blog Posts */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Blog Articles
            </span>
            <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FileText size={16} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{publishedBlogCount} Published</p>
          <p className="text-xs text-slate-500 mt-1">{blogCount} total posts created</p>
          <Link
            href="/admin/blog"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-800"
          >
            <span>All Articles</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Google Search Console */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Search Console
            </span>
            <div
              className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                hasGsc ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
              }`}
            >
              <Code2 size={16} />
            </div>
          </div>
          <p className="text-lg font-bold text-slate-900 mt-2 flex items-center gap-1.5">
            {hasGsc ? (
              <>
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span>Tag Configured</span>
              </>
            ) : (
              <>
                <AlertCircle size={16} className="text-amber-500" />
                <span>Verification Empty</span>
              </>
            )}
          </p>
          <p className="text-xs text-slate-500 mt-1">Google site ownership meta tag</p>
          <Link
            href="/admin/snippets"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            <span>Setup GSC</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Google Analytics */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Google Analytics
            </span>
            <div
              className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                hasGa ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"
              }`}
            >
              <Code2 size={16} />
            </div>
          </div>
          <p className="text-lg font-bold text-slate-900 mt-2 flex items-center gap-1.5">
            {hasGa ? (
              <>
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span>Tracking Active</span>
              </>
            ) : (
              <>
                <span className="text-slate-400">Not configured</span>
              </>
            )}
          </p>
          <p className="text-xs text-slate-500 mt-1">GA4 Measurement ID</p>
          <Link
            href="/admin/snippets"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            <span>Configure GA4</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Password & Security Card */}
      <div className="bg-gradient-to-r from-indigo-50/90 via-white to-indigo-50/40 rounded-2xl border border-indigo-100 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-indigo-600 text-white shrink-0">
            <KeyRound size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>Admin Password &amp; Username Management</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded-full">
                Gmail OTP Verified
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Change default credentials to your custom username and password securely via Gmail verification code.
            </p>
          </div>
        </div>

        <Link
          href="/admin/settings"
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors shrink-0 self-start sm:self-auto"
        >
          <Shield size={13} />
          <span>Change Password &amp; Settings</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      {/* Pages SEO Quick Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">On-Page SEO Status</h2>
            <p className="text-xs text-slate-500 mt-0.5">Customize Titles, Meta Descriptions, and Focus Keywords for each page</p>
          </div>
          <Link
            href="/admin/seo"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>Open SEO Editor</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-slate-500 uppercase tracking-wider font-semibold">
                <th className="py-3 px-5">Page</th>
                <th className="py-3 px-5">SEO Title</th>
                <th className="py-3 px-5">Focus Keyword</th>
                <th className="py-3 px-5">Robots</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Object.entries(store.seo).map(([key, item]) => (
                <tr key={key} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-5 font-bold text-slate-900 uppercase">
                    /{key === "home" ? "" : key}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 max-w-xs truncate">
                    {item.title}
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="inline-block bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-md border border-indigo-100">
                      {item.focusKeyword || "None"}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-slate-500">
                    {item.robots || "index, follow"}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <Link
                      href={`/admin/seo?page=${key}`}
                      className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline"
                    >
                      Edit SEO
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Blog Posts */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Blog Articles</h2>
            <p className="text-xs text-slate-500 mt-0.5">Articles published on your portfolio</p>
          </div>
          <Link
            href="/admin/blog/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-3.5 py-1.5 text-xs font-semibold transition-colors"
          >
            <PlusCircle size={13} />
            <span>Add New Post</span>
          </Link>
        </div>

        {store.blog.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No blog articles published yet. Click &quot;Add New Post&quot; to write your first article.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {store.blog.slice(0, 5).map((post) => (
              <div
                key={post.id}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        post.published ? "bg-emerald-500" : "bg-amber-400"
                      }`}
                    />
                    <span className="text-xs font-bold text-slate-900">{post.title}</span>
                    <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                      {post.category || "SEO"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">{post.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-slate-400">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
                  >
                    <span>View</span>
                    <ExternalLink size={12} />
                  </Link>
                  <Link
                    href={`/admin/blog/edit/${post.id}`}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
