import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    // 1. IP extraction & rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const limitResult = await rateLimit(ip);
    if (!limitResult.success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // 2. Parse body & Zod validation
    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      const issue = result.error.issues[0]?.message || "Invalid input";
      return NextResponse.json({ error: issue }, { status: 400 });
    }

    const { name, email, website, services, message, honeypot } = result.data;

    // Honeypot spam protection
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json({ success: true, message: "Message sent." });
    }

    // 3. Optional Cloudflare Turnstile verification if env keys are configured
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    const turnstileToken = body.turnstileToken;
    if (turnstileSecret && turnstileToken) {
      try {
        const verifyRes = await fetch(
          "https://challenges.cloudflare.com/turnstile/v0/siteverify",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              secret: turnstileSecret,
              response: turnstileToken,
              remoteip: ip,
            }),
          }
        );
        const verifyData = await verifyRes.json();
        if (!verifyData.success) {
          return NextResponse.json(
            { error: "CAPTCHA verification failed." },
            { status: 400 }
          );
        }
      } catch {
        // Continue if verification error
      }
    }

    // 4. Send email with Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "waqilhafiz333@gmail.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      const emailContent = `
Name: ${name}
Email: ${email}
Website: ${website || "Not provided"}
Services: ${services && services.length > 0 ? services.join(", ") : "General Inquiry"}

Message:
${message}
      `.trim();

      const { error: resendError } = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `New SEO Inquiry from ${name}`,
        text: emailContent,
      });

      if (resendError) {
        console.error("Resend error:", resendError);
        return NextResponse.json(
          { error: "Failed to send email. Please try again or email directly." },
          { status: 500 }
        );
      }
    } else {
      // In development or when unconfigured, log safely
      console.log("Mock email sent (RESEND_API_KEY not set):", {
        to: toEmail,
        name,
        email,
        website,
        services,
        message,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your message has been received.",
    });
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
