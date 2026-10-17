import { NextRequest, NextResponse } from "next/server";
import {
  validateAdminLogin,
  setAdminSession,
  setCustomCredentialsCookie,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const authResult = await validateAdminLogin(username, password);

    if (!authResult.valid) {
      return NextResponse.json(
        { error: "Invalid username or password. Please try again." },
        { status: 401 }
      );
    }

    // Set active admin session token
    await setAdminSession(authResult.username);

    // Refresh persistent encrypted cookie on this client device
    await setCustomCredentialsCookie(authResult.username, password);

    return NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: { username: authResult.username },
    });
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
