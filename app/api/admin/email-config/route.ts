import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getStoredEmailConfig, updateStoredEmailConfig } from "@/lib/admin-store";
import { sendOtpEmail } from "@/lib/admin-otp";

export async function GET() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = await getStoredEmailConfig();
  return NextResponse.json({
    success: true,
    config: {
      provider: config.provider || "gmail",
      gmailUser: config.gmailUser || "",
      hasGmailAppPassword: Boolean(config.gmailAppPassword),
      hasResendApiKey: Boolean(config.resendApiKey),
    },
  });
}

export async function POST(req: NextRequest) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { provider, gmailUser, gmailAppPassword, resendApiKey, testRecipient } = body;

    const updated = await updateStoredEmailConfig({
      provider: provider || "gmail",
      gmailUser: gmailUser !== undefined ? gmailUser : undefined,
      gmailAppPassword: gmailAppPassword ? gmailAppPassword : undefined,
      resendApiKey: resendApiKey ? resendApiKey : undefined,
    });

    // If test email requested
    if (testRecipient && testRecipient.includes("@")) {
      const testResult = await sendOtpEmail({
        toEmail: testRecipient.trim(),
        otp: "123456",
        purpose: "login",
      });

      if (!testResult.success) {
        return NextResponse.json(
          {
            error: testResult.error || "Failed to deliver test email. Please verify credentials.",
            saved: true,
          },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Settings saved & test email successfully delivered to ${testRecipient.trim()}!`,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Email delivery configuration saved successfully!",
    });
  } catch (error) {
    console.error("Email config error:", error);
    return NextResponse.json(
      { error: "Failed to update email delivery configuration." },
      { status: 500 }
    );
  }
}
