import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminStoreData, updatePageSeo } from "@/lib/admin-store";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await getAdminStoreData();
  return NextResponse.json({ success: true, seo: store.seo });
}

export async function POST(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { pageKey, seo } = body;

    if (!pageKey || !seo) {
      return NextResponse.json({ error: "pageKey and seo data are required" }, { status: 400 });
    }

    const updated = await updatePageSeo(pageKey, seo);
    return NextResponse.json({ success: true, pageKey, seo: updated });
  } catch (error) {
    console.error("SEO update error:", error);
    return NextResponse.json({ error: "Failed to update SEO data" }, { status: 500 });
  }
}
