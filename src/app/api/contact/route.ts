import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { siteConfig } from "@/config/site";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(25),
  inquiryType: z.enum([
    "Job Opportunity",
    "Freelance Project",
    "Business Inquiry",
    "Collaboration",
    "Internship Inquiry",
    "General Inquiry",
  ]),
  subject: z.string().trim().min(3, "Please enter a subject.").max(150),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2000),
  // Honeypot anti-spam field
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();

    // Silently reject bots that fill the hidden honeypot
    if (typeof raw?.website === "string" && raw.website.length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid form submission.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const resendKey = process.env.RESEND_API_KEY;

    if (!resendKey) {
      return NextResponse.json(
        {
          ok: false,
          requiresConfiguration: true,
          error: `Email delivery service (RESEND_API_KEY) is not configured yet in this environment. You can email ${siteConfig.email} directly or use WhatsApp.`,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(resendKey);
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `[Portfolio · ${data.inquiryType}] ${data.subject}`,
      text: [
        `New inquiry from Satvik Nayak Portfolio`,
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Inquiry Type: ${data.inquiryType}`,
        `Subject: ${data.subject}`,
        ``,
        `Message:`,
        data.message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Failed to dispatch email via Resend." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: "resend" }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process contact request." },
      { status: 500 }
    );
  }
}
