import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { companyInfo } from "@/lib/constants";
import type { ContactFormPayload } from "@/types";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const FROM_EMAIL = `${companyInfo.name} <noreply@indigomanpower.com>`;

const submissionsByIp = new Map<string, number[]>();

let resendClient: Resend | null = null;

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return null;
  }

  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }

  return resendClient;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  return forwardedFor?.split(",")[0]?.trim() || realIp || "local";
}

function assertRateLimit(ip: string) {
  const now = Date.now();
  const recent = (submissionsByIp.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    throw new Error("Too many submissions. Please try again later.");
  }

  submissionsByIp.set(ip, [...recent, now]);
}

function parsePayload(body: unknown): ContactFormPayload {
  if (!isRecord(body)) {
    throw new Error("Invalid request body.");
  }

  if (body.userType !== "employer" && body.userType !== "jobseeker") {
    throw new Error("Please select whether you are an employer or job seeker.");
  }

  const payload: ContactFormPayload = {
    name: asString(body.name),
    email: asString(body.email).toLowerCase(),
    phone: asString(body.phone),
    userType: body.userType,
    country: asString(body.country),
    category: asString(body.category),
    message: asString(body.message),
    consent: body.consent === true,
  };

  if (!payload.name) {
    throw new Error("Full name is required.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    throw new Error("A valid email address is required.");
  }

  if (!payload.message || payload.message.length < 10) {
    throw new Error("Message must be at least 10 characters.");
  }

  if (!payload.consent) {
    throw new Error("Consent is required before sending an inquiry.");
  }

  return payload;
}

function userTypeLabel(userType: ContactFormPayload["userType"]) {
  return userType === "employer"
    ? "Employer looking to hire"
    : "Job Seeker looking for work";
}

function emailShell(title: string, content: string) {
  return `
    <div style="margin:0;background:#F8F5F0;padding:32px 16px;font-family:Arial,sans-serif;color:#1A1A1A">
      <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #eadfe0;border-radius:18px;overflow:hidden">
        <div style="background:#1A1A1A;padding:24px 28px;border-top:5px solid #C8102E">
          <p style="margin:0;color:#C8102E;font-size:28px;letter-spacing:2px;font-weight:700">IndiGo</p>
          <p style="margin:4px 0 0;color:#FFFFFF;font-size:12px;letter-spacing:2px;text-transform:uppercase">Manpower Promoters</p>
        </div>
        <div style="padding:28px">
          <h1 style="margin:0 0 18px;color:#1A1A1A;font-size:24px;line-height:1.25">${escapeHtml(title)}</h1>
          ${content}
        </div>
      </div>
    </div>
  `;
}

function inquiryHtml(payload: ContactFormPayload) {
  const rows = [
    ["Full Name", payload.name],
    ["Email Address", payload.email],
    ["Phone Number", payload.phone ?? "Not provided"],
    ["I am a", userTypeLabel(payload.userType)],
    ["Country of Interest", payload.country || "Not selected"],
    ["Job Category", payload.category || "Not selected"],
    ["Message", payload.message],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="width:190px;padding:12px;border:1px solid #eee;font-weight:700;background:#fbf8f8">${escapeHtml(label)}</td>
          <td style="padding:12px;border:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td>
        </tr>
      `,
    )
    .join("");

  return emailShell(
    "New Website Inquiry",
    `<p style="margin:0 0 18px;line-height:1.7">A new inquiry was submitted through the IndiGo Manpower Promoters website.</p>
     <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:14px">${tableRows}</table>`,
  );
}

function receiptHtml(payload: ContactFormPayload) {
  return emailShell(
    `Thank you, ${payload.name}`,
    `<p style="margin:0 0 14px;line-height:1.7">Thank you ${escapeHtml(payload.name)}, we have received your message and will respond within 24 hours.</p>
     <p style="margin:0 0 20px;line-height:1.7">- IndiGo Manpower Team</p>
     <p style="margin:0;color:#6B6B6B;font-size:14px;line-height:1.7">
       Office: ${escapeHtml(companyInfo.address)}<br />
       Phone: ${escapeHtml(companyInfo.phone1)} / ${escapeHtml(companyInfo.phone2)}<br />
       Email: ${escapeHtml(companyInfo.email)}
     </p>`,
  );
}

async function readJson(request: NextRequest) {
  try {
    return await request.json();
  } catch {
    throw new Error("Invalid JSON request body.");
  }
}

export async function POST(request: NextRequest) {
  try {
    assertRateLimit(getClientIp(request));
    const payload = parsePayload(await readJson(request));
    const resend = getResend();

    if (!resend) {
      return NextResponse.json(
        { success: false, error: "Email service is not configured." },
        { status: 500 },
      );
    }

    const inquiry = await resend.emails.send({
      from: FROM_EMAIL,
      to: companyInfo.email,
      replyTo: payload.email,
      subject: `New Inquiry — ${payload.name} — ${userTypeLabel(payload.userType)}`,
      html: inquiryHtml(payload),
    });

    if (inquiry.error) {
      return NextResponse.json(
        { success: false, error: "Unable to send inquiry email." },
        { status: 500 },
      );
    }

    const receipt = await resend.emails.send({
      from: FROM_EMAIL,
      to: payload.email,
      subject: "We Received Your Inquiry | IndiGo Manpower Promoters",
      html: receiptHtml(payload),
    });

    if (receipt.error) {
      return NextResponse.json(
        { success: false, error: "Unable to send confirmation email." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, message: "Email sent" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Validation failed.";
    const status = message.startsWith("Too many submissions") ? 429 : 400;

    return NextResponse.json({ success: false, error: message }, { status });
  }
}
