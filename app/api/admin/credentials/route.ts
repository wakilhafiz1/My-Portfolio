import { NextRequest, NextResponse } from "next/server";
import {
  isAdminAuthenticated,
  getAdminCredentials,
  setAdminSession,
  setCustomCredentialsCookie,
} from "@/lib/admin-auth";
import { updateStoredAuthCredentials } from "@/lib/admin-store";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const creds = await getAdminCredentials();
  return NextResponse.json({
    success: true,
    username: creds.username,
  });
}

export async function POST(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { currentPassword, newUsername, newPassword, confirmPassword } = body;

    const creds = await getAdminCredentials();

    // Verify current password
    if (!currentPassword) {
      return NextResponse.json(
        { error: "Current password is required to make changes." },
        { status: 400 }
      );
    }

    if (currentPassword !== creds.password) {
      return NextResponse.json(
        { error: "Incorrect current password. Please try again." },
        { status: 400 }
      );
    }

    // Validate new username
    const trimmedUsername = (newUsername || "").trim();
    if (trimmedUsername.length < 3) {
      return NextResponse.json(
        { error: "Username must be at least 3 characters long." },
        { status: 400 }
      );
    }

    // Validate new password
    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: "New password and confirmation password do not match." },
        { status: 400 }
      );
    }

    // Save updated credentials
    await setCustomCredentialsCookie(trimmedUsername, newPassword);
    await updateStoredAuthCredentials(trimmedUsername, newPassword);

    // Refresh active session token with new username
    await setAdminSession(trimmedUsername);

    return NextResponse.json({
      success: true,
      message: "Admin username and password updated successfully!",
      username: trimmedUsername,
    });
  } catch (error) {
    console.error("Credentials update error:", error);
    return NextResponse.json(
      { error: "Failed to update admin credentials." },
      { status: 500 }
    );
  }
}
