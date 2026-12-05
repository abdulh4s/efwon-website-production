import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";


const allowedEnquiryTypes = [
  "Web & Application Development",
  "Website & E-commerce",
  "Cloud Infrastructure & DevOps",
  "AI Integration & Automation",
  "Data Management",
  "Graphic Design & Branding",
  "General Enquiry",
  "Other",
];

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  enquiryType?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const globalForContact = globalThis as typeof globalThis & {
  contactRateLimit?: Map<string, RateLimitEntry>;
};

const rateLimit =
  globalForContact.contactRateLimit ??
  (globalForContact.contactRateLimit = new Map<string, RateLimitEntry>());

function getTicketReference() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `EFW-${date}-${suffix}`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const limit = 5;

  if (rateLimit.size > 2000) {
    for (const [key, entry] of rateLimit) {
      if (entry.resetAt <= now) rateLimit.delete(key);
    }
  }

  const current = rateLimit.get(ip);

  if (!current || current.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (current.count >= limit) return true;

  current.count += 1;
  return false;
}

async function sendMail(message: Record<string, unknown>) {
  const apiKey = process.env.MAILMOOSE_API_KEY;
  const apiUrl = (
    process.env.MAILMOOSE_API_URL ||
    "https://www.mailmoose.dev/api/v1"
  ).replace(/\/+$/, "");

  if (!apiKey) {
    throw new Error("MailMoose is not configured");
  }

  const response = await fetch(`${apiUrl}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({}));

  return { ok: response.ok, status: response.status, data };
}

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many enquiries. Please try again later." },
      { status: 429 },
    );
  }

  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your form and try again." },
      { status: 400 },
    );
  }

  const ticketReference = getTicketReference();

  // Silently accept honeypot submissions without sending email.
  if (typeof payload.website === "string" && payload.website.trim()) {
    return NextResponse.json({
      success: true,
      ticketReference,
      confirmationSent: true,
    });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const company =
    typeof payload.company === "string" ? payload.company.trim() : "";
  const enquiryType =
    typeof payload.enquiryType === "string" ? payload.enquiryType.trim() : "";
  const subject =
    typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !name ||
    name.length > 100 ||
    !validEmail ||
    email.length > 254 ||
    company.length > 120 ||
    !allowedEnquiryTypes.includes(enquiryType) ||
    subject.length < 4 ||
    subject.length > 160 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { error: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const from =
    process.env.MAILMOOSE_FROM || "EF WON <hello@ef-won.com>";
  const inbox = process.env.MAILMOOSE_TO || "hello@ef-won.com";

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || "Not provided");
  const safeType = escapeHtml(enquiryType);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  const internalText = [
    `New EF WON website enquiry`,
    `Ticket reference: ${ticketReference}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Enquiry type: ${enquiryType}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  const internalHtml = `
    <h2>New EF WON website enquiry</h2>
    <p><strong>Ticket reference:</strong> ${ticketReference}</p>
    <hr>
    <p><strong>Name:</strong> ${safeName}</p>
    <p><strong>Email:</strong> ${safeEmail}</p>
    <p><strong>Company:</strong> ${safeCompany}</p>
    <p><strong>Enquiry type:</strong> ${safeType}</p>
    <p><strong>Subject:</strong> ${safeSubject}</p>
    <p><strong>Message:</strong><br>${safeMessage}</p>
  `;

  let internalResult;

  try {
    internalResult = await sendMail({
      from,
      to: [inbox],
      reply_to: email,
      subject: `[${ticketReference}] New website enquiry: ${subject}`,
      body: internalText,
      html: internalHtml,
      campaign: "efwon_contact_internal",
    });
  } catch {
    return NextResponse.json(
      { error: "We couldn't submit your enquiry right now. Please try again later." },
      { status: 502 },
    );
  }

  if (!internalResult.ok) {
    console.error("MailMoose internal notification failed:", internalResult.status);
    return NextResponse.json(
      { error: "We couldn't submit your enquiry right now. Please try again later." },
      { status: 502 },
    );
  }

  const confirmationHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#0f172a;line-height:1.7">
      <h2 style="margin-bottom:8px">Thank you for contacting EF WON.</h2>
      <p>Hi ${safeName},</p>
      <p>We've successfully received your enquiry. Our team will review your message and get back to you by email.</p>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:20px;margin:24px 0">
        <p style="margin:0;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:1px">Your enquiry reference</p>
        <p style="font-size:22px;font-weight:bold;margin:8px 0 0">${ticketReference}</p>
      </div>
      <p>Please keep this reference for future correspondence.</p>
      <p>Best regards,<br><strong>EF WON</strong><br><a href="mailto:hello@ef-won.com">hello@ef-won.com</a></p>
    </div>
  `;

  let confirmationSent = false;

  try {
    const confirmationResult = await sendMail({
      from,
      to: [email],
      reply_to: inbox,
      subject: `We've received your enquiry — ${ticketReference}`,
      body: [
        `Hi ${name},`,
        "",
        "Thank you for contacting EF WON.",
        "We've successfully received your enquiry and will review your message.",
        "",
        `Your enquiry reference: ${ticketReference}`,
        "",
        "Please keep this reference for future correspondence.",
        "",
        "Best regards,",
        "EF WON",
        inbox,
      ].join("\n"),
      html: confirmationHtml,
      campaign: "efwon_contact_confirmation",
      confirmNewRecipient: true,
    });

    confirmationSent = confirmationResult.ok;

    if (!confirmationResult.ok) {
      console.error(
        "MailMoose customer confirmation failed:",
        confirmationResult.status,
      );
    }
  } catch {
    console.error("MailMoose customer confirmation request failed.");
  }

  return NextResponse.json({
    success: true,
    ticketReference,
    confirmationSent,
  });
}
