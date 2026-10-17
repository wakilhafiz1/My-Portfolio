import crypto from "crypto";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { getStoredEmailConfig } from "@/lib/admin-store";

export function generate6DigitOtp(): string {
  // Generates a cryptographically strong 6-digit numeric string
  const num = crypto.randomInt(100000, 999999);
  return num.toString();
}

export function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return email;
  if (user.length <= 3) {
    return `${user[0]}***@${domain}`;
  }
  return `${user.slice(0, 2)}***${user.slice(-1)}@${domain}`;
}

export async function sendOtpEmail({
  toEmail,
  otp,
  purpose,
  newUsername,
}: {
  toEmail: string;
  otp: string;
  purpose: "change_credentials" | "login";
  newUsername?: string;
}): Promise<{ success: boolean; error?: string }> {
  const cleanTargetEmail = (toEmail || "").trim();
  if (!cleanTargetEmail || !cleanTargetEmail.includes("@")) {
    return { success: false, error: "Please provide a valid recipient email address." };
  }

  const isChange = purpose === "change_credentials";
  const subject = isChange
    ? `Admin Credentials Verification Code: ${otp}`
    : `Admin Login Verification Code: ${otp}`;

  const headingText = isChange
    ? "Verify New Admin Credentials"
    : "Admin Panel Login Verification";

  const descriptionText = isChange
    ? `You requested to update your Admin credentials to username: <strong>${newUsername || "admin"}</strong>. Enter the verification code below to confirm and activate this change.`
    : "Enter the verification code below to securely log in to your Sayed Portfolio Admin Dashboard.";

  const htmlBody = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px;">
        <div style="max-width: 520px; margin: 0 auto; background-color: #ffffff; border-radius: 20px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.04);">
          <div style="background-color: #0f172a; padding: 24px; text-align: center;">
            <div style="display: inline-block; width: 40px; height: 40px; background-color: #4f46e5; border-radius: 10px; color: #ffffff; font-weight: 800; font-size: 16px; line-height: 40px; margin-bottom: 8px;">
              SW
            </div>
            <h1 style="color: #ffffff; font-size: 20px; margin: 0; font-weight: 700;">Sayed Portfolio Admin Panel</h1>
          </div>
          
          <div style="padding: 32px 28px;">
            <h2 style="color: #0f172a; font-size: 18px; margin-top: 0; margin-bottom: 12px;">${headingText}</h2>
            <p style="color: #475569; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
              ${descriptionText}
            </p>

            <div style="background-color: #f1f5f9; border: 2px dashed #cbd5e1; border-radius: 14px; padding: 20px; text-align: center; margin-bottom: 24px;">
              <span style="font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #4338ca; font-family: monospace;">
                ${otp}
              </span>
              <p style="color: #64748b; font-size: 12px; margin-top: 8px; margin-bottom: 0;">
                Valid for 10 minutes · Single use only
              </p>
            </div>

            <p style="color: #64748b; font-size: 12px; line-height: 1.5; margin-bottom: 0;">
              If you did not request this verification code, please ignore this email. Your admin account credentials will remain untouched.
            </p>
          </div>

          <div style="background-color: #f8fafc; border-top: 1px solid #f1f5f9; padding: 16px 28px; text-align: center;">
            <p style="color: #94a3b8; font-size: 11px; margin: 0;">
              Sayed Waqilul Hafiz Portfolio System · Automated Security Verification
            </p>
          </div>
        </div>
      </body>
    </html>
  `.trim();

  const textBody = `
Sayed Portfolio Admin Panel

${headingText}
${descriptionText.replace(/<[^>]*>?/gm, "")}

Your Verification Code: ${otp}
(Valid for 10 minutes)

If you did not request this, please ignore this message.
  `.trim();

  const emailConfig = await getStoredEmailConfig();

  // Method 1: Gmail SMTP (via Nodemailer)
  if (emailConfig.gmailUser && emailConfig.gmailAppPassword) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: emailConfig.gmailUser,
          pass: emailConfig.gmailAppPassword.replace(/\s+/g, ""),
        },
      });

      await transporter.sendMail({
        from: `"Sayed Admin Panel" <${emailConfig.gmailUser}>`,
        to: cleanTargetEmail,
        subject,
        html: htmlBody,
        text: textBody,
      });

      return { success: true };
    } catch (err: unknown) {
      console.error("Gmail SMTP send error:", err);
      return {
        success: false,
        error:
          err instanceof Error
            ? `Gmail sending failed: ${err.message}`
            : "Failed to send email via Gmail SMTP. Please check your Gmail App Password.",
      };
    }
  }

  // Method 2: Resend API
  if (emailConfig.resendApiKey) {
    try {
      const resend = new Resend(emailConfig.resendApiKey);
      const fromEmail = process.env.CONTACT_FROM_EMAIL || "Sayed Portfolio <onboarding@resend.dev>";
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: cleanTargetEmail,
        subject,
        html: htmlBody,
        text: textBody,
      });

      if (error) {
        console.error("Resend API error:", error);
        return {
          success: false,
          error: error.message || "Failed to send email via Resend service.",
        };
      }

      return { success: true };
    } catch (err: unknown) {
      console.error("Resend send error:", err);
      return {
        success: false,
        error: err instanceof Error ? err.message : "Failed to send email via Resend.",
      };
    }
  }

  // If no email service is configured, inform user cleanly
  return {
    success: false,
    error:
      "ইমেইল সার্ভিস কনফিগার করা নেই। অনুগ্রহ করে Settings পেজ থেকে আপনার Gmail (App Password) অথবা Resend API Key যুক্ত করুন যাতে আপনার প্রবেশ করানো যেকোনো ইমেইলে ওটিপি কোড সরাসরি পাঠানো যায়।",
  };
}
