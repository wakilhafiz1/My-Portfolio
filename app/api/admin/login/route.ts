import { NextRequest, NextResponse } from "next/server";
import { getAdminCredentials, setAdminSession } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password } = body;

    const creds = await getAdminCredentials();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    if (username.trim() !== creds.username || password !== creds.password) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    await setAdminSession(creds.username);

    return NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: { username: creds.username },
    });
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
