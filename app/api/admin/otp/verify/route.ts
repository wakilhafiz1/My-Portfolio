import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getOtpChallengeCookie,
  clearOtpChallengeCookie,
  setCustomCredentialsCookie,
  setAdminSession,
  getAdminSecret,
  getAdminCredentials,
} from "@/lib/admin-auth";
import { updateStoredAuthCredentials } from "@/lib/admin-store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { otp } = body;

    const cleanOtp = (otp || "").toString().trim();
    if (!cleanOtp || cleanOtp.length < 6) {
      return NextResponse.json(
        { error: "Please enter the complete 6-digit verification code." },
        { status: 400 }
      );
    }

    const challenge = await getOtpChallengeCookie();
    if (!challenge) {
      return NextResponse.json(
        { error: "No active verification challenge found or it has expired. Please request a new code." },
        { status: 400 }
      );
    }

    if (Date.now() > challenge.expiresAt) {
      await clearOtpChallengeCookie();
      return NextResponse.json(
        { error: "This verification code has expired. Please request a new code." },
        { status: 400 }
      );
    }

    // Verify OTP hash using timing-safe comparison
    const secret = getAdminSecret();
    const inputHash = crypto
      .createHmac("sha256", secret)
      .update(cleanOtp)
      .digest("hex");

    const expectedBuf = Buffer.from(challenge.otpHash, "hex");
    const inputBuf = Buffer.from(inputHash, "hex");

    if (expectedBuf.length !== inputBuf.length || !crypto.timingSafeEqual(expectedBuf, inputBuf)) {
      return NextResponse.json(
        { error: "Incorrect verification code. Please check your email and try again." },
        { status: 400 }
      );
    }

    // OTP is verified! Handle according to purpose
    if (challenge.purpose === "change_credentials") {
      const newUsername = challenge.newUsername || "admin";
      const newPassword = challenge.newPassword || "";

      if (!newPassword) {
        return NextResponse.json(
          { error: "Password was missing from verification session. Please retry." },
          { status: 400 }
        );
      }

      // 1. Save in encrypted client cookie (1-year persistent lifetime across Vercel requests)
      await setCustomCredentialsCookie(newUsername, newPassword);

      // 2. Save in server store (writes to /tmp/admin-auth.json and data/admin-store.json)
      await updateStoredAuthCredentials(newUsername, newPassword);

      // 3. Refresh active admin session
      await setAdminSession(newUsername);

      // 4. Clear pending challenge
      await clearOtpChallengeCookie();

      return NextResponse.json({
        success: true,
        message: "Admin credentials successfully verified and updated! You can now log in using your new username and password.",
        username: newUsername,
      });
    }

    if (challenge.purpose === "login") {
      const creds = await getAdminCredentials();
      const loginUser = creds.username || "admin";

      // 1. Establish session
      await setAdminSession(loginUser);

      // 2. Clear challenge cookie
      await clearOtpChallengeCookie();

      return NextResponse.json({
        success: true,
        message: "Email OTP verification successful. Welcome back!",
        username: loginUser,
      });
    }

    return NextResponse.json({ error: "Unknown verification purpose." }, { status: 400 });
  } catch (error) {
    console.error("OTP verify error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during verification." },
      { status: 500 }
    );
  }
}
