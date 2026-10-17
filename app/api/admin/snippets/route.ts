import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSnippetSettings, updateSnippetSettings } from "@/lib/admin-store";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snippets = await getSnippetSettings();
  return NextResponse.json({ success: true, snippets });
}

export async function POST(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updated = await updateSnippetSettings(body);
    return NextResponse.json({ success: true, snippets: updated });
  } catch (error) {
    console.error("Snippets update error:", error);
    return NextResponse.json({ error: "Failed to update snippet settings" }, { status: 500 });
  }
}
