import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminStoreData, saveAdminStoreData } from "@/lib/admin-store";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await getAdminStoreData();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const backupData = await req.json();
    if (!backupData.seo || !backupData.snippets || !Array.isArray(backupData.blog)) {
      return NextResponse.json({ error: "Invalid backup data structure" }, { status: 400 });
    }

    await saveAdminStoreData(backupData);
    return NextResponse.json({ success: true, message: "Data restored successfully." });
  } catch (error) {
    console.error("Restore error:", error);
    return NextResponse.json({ error: "Failed to restore backup" }, { status: 500 });
  }
}
