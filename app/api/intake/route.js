import { NextResponse } from "next/server";
import { sendIntakeEmail, mailerConfigured } from "@/lib/mailer";

// Receives submissions from the contact, sponsor intake, ecosystem partner and careers forms.
// Submissions are validated, logged, and emailed to the team via SMTP (see lib/mailer.js).

// nodemailer needs the Node.js runtime (not the Edge runtime).
export const runtime = "nodejs";

const TYPES = new Set(["public_contact", "property_submission", "partner_application", "career_application"]);
const MAX_FILE_BYTES = 10 * 1024 * 1024;

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  return json.success === true;
}

function fail(message, status, errors) {
  return NextResponse.json({ success: false, message, ...(errors ? { errors } : {}) }, { status });
}

export async function POST(request) {
  let payload = {};
  let file = null;
  const contentType = request.headers.get("content-type") || "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") payload[key] = value;
        else if (key === "file") file = value;
      }
    } else {
      payload = await request.json();
    }
  } catch {
    return fail("Invalid request body.", 400);
  }

  const { type, captcha_token: captchaToken, source_url: sourceUrl, ...fields } = payload || {};
  if (!type || typeof type !== "string") return fail("Missing submission type.", 422, { type: ["Required"] });
  if (!TYPES.has(type)) console.warn(`[intake] unrecognised submission type "${type}"`);
  if (file && file.size > MAX_FILE_BYTES) return fail("File is too large. Maximum size is 10 MB.", 413);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!(await verifyTurnstile(captchaToken, ip))) return fail("Verification failed. Please try again.", 400);

  const submission = {
    id: crypto.randomUUID(),
    type,
    source_url: sourceUrl || null,
    fields,
    file: file ? { name: file.name, size: file.size, type: file.type } : null,
    received_at: new Date().toISOString(),
  };
  console.info("[intake] submission received", JSON.stringify(submission));

  if (mailerConfigured()) {
    try {
      const attachments = [];
      if (file) {
        const content = Buffer.from(await file.arrayBuffer());
        attachments.push({
          filename: file.name || "attachment",
          content,
          contentType: file.type || undefined,
        });
      }
      await sendIntakeEmail(submission, attachments);
    } catch (err) {
      console.error("[intake] failed to send notification email", err);
      return fail("We received your details but could not notify the team. Please try again shortly.", 502);
    }
  } else {
    console.warn("[intake] SMTP not configured; submission logged but no email sent.");
  }

  return NextResponse.json({ success: true, message: "OK", data: { id: submission.id } });
}
