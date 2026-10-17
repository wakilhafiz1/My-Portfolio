import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  isAdminAuthenticated,
  setOtpChallengeCookie,
  getAdminSecret,
} from "@/lib/admin-auth";
import {
  generate6DigitOtp,
  sendOtpEmail,
  maskEmail,
} from "@/lib/admin-otp";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { purpose, email, newUsername, newPassword, confirmPassword } = body;

    if (purpose !== "change_credentials" && purpose !== "login") {
      return NextResponse.json(
        { error: "Invalid purpose specified." },
        { status: 400 }
      );
    }

    const cleanEmail = (email || "").toString().trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address where you want to receive the verification code." },
        { status: 400 }
      );
    }

    // If changing credentials, verify current session and input validity
    if (purpose === "change_credentials") {
      const isAuth = await isAdminAuthenticated();
      if (!isAuth) {
        return NextResponse.json(
          { error: "Unauthorized. Please log in before changing credentials." },
          { status: 401 }
        );
      }

      const trimmedUsername = (newUsername || "").trim();
      if (trimmedUsername.length < 3) {
        return NextResponse.json(
          { error: "Username must be at least 3 characters long." },
          { status: 400 }
        );
      }

      if (!newPassword || newPassword.length < 6) {
        return NextResponse.json(
          { error: "Password must be at least 6 characters long." },
          { status: 400 }
        );
      }

      if (confirmPassword && newPassword !== confirmPassword) {
        return NextResponse.json(
          { error: "New password and confirmation password do not match." },
          { status: 400 }
        );
      }
    }

    // Generate 6-digit OTP
    const otp = generate6DigitOtp();
    const secret = getAdminSecret();
    const otpHash = crypto
      .createHmac("sha256", secret)
      .update(otp)
      .digest("hex");

    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store encrypted challenge in secure cookie
    await setOtpChallengeCookie({
      otpHash,
      purpose,
      email: cleanEmail,
      newUsername: purpose === "change_credentials" ? (newUsername || "").trim() : undefined,
      newPassword: purpose === "change_credentials" ? newPassword : undefined,
      expiresAt,
    });

    // Send email to ANY email specified by user
    const emailResult = await sendOtpEmail({
      toEmail: cleanEmail,
      otp,
      purpose,
      newUsername: purpose === "change_credentials" ? (newUsername || "").trim() : undefined,
    });

    if (!emailResult.success) {
      return NextResponse.json(
        {
          error:
            emailResult.error ||
            "Failed to send email. Please check your email configuration.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Verification code sent to ${cleanEmail}. Check your inbox or spam folder.`,
      email: cleanEmail,
      emailMasked: maskEmail(cleanEmail),
    });
  } catch (error) {
    console.error("OTP send error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while generating verification code." },
      { status: 500 }
    );
  }
}
