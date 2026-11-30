import "server-only";
import nodemailer from "nodemailer";

// SMTP mailer for intake submissions (see app/api/intake/route.js).
// Configured entirely through environment variables so no secrets live in the repo.
//
// Required env vars (set in .env.local for local dev and in the Vercel project settings for production):
//   SMTP_HOST   e.g. mail.privateemail.com
//   SMTP_PORT   e.g. 465 (SSL) or 587 (STARTTLS)
//   SMTP_USER   full mailbox login, e.g. hiring@redswan.us.com
//   SMTP_PASS   mailbox password
// Optional:
//   SMTP_SECURE "true" | "false" (defaults to true when port is 465)
//   MAIL_FROM   From header (defaults to SMTP_USER)
//   MAIL_TO     recipient(s), comma-separated (defaults to SMTP_USER)

let cachedTransport = null;

function readConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure =
    process.env.SMTP_SECURE != null ? process.env.SMTP_SECURE === "true" : port === 465;
  const from = process.env.MAIL_FROM || user;
  const to = process.env.MAIL_TO || user;
  return { host, port, user, pass, secure, from, to };
}

export function mailerConfigured() {
  const { host, user, pass } = readConfig();
  return Boolean(host && user && pass);
}

function getTransport() {
  if (cachedTransport) return cachedTransport;
  const { host, port, user, pass, secure } = readConfig();
  if (!host || !user || !pass) {
    throw new Error("SMTP is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS.");
  }
  cachedTransport = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
  return cachedTransport;
}

const TYPE_LABELS = {
  public_contact: "Contact enquiry",
  property_submission: "Property submission",
  partner_application: "Ecosystem partner application",
  career_application: "Career application",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function prettifyKey(key) {
  return key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function buildSubject(submission) {
  const label = TYPE_LABELS[submission.type] || "Website submission";
  const f = submission.fields || {};
  const who =
    f.candidate_name || f.name || f.full_name || f.contact_name || f.company_name || f.email;
  const role = f.target_position_title;
  if (submission.type === "career_application" && role) {
    return `${label}: ${role}${who ? ` — ${who}` : ""}`;
  }
  return who ? `${label} — ${who}` : label;
}

function buildBodies(submission) {
  const f = submission.fields || {};
  const rows = Object.entries(f).filter(([, v]) => v != null && String(v).trim() !== "");

  const textLines = [
    `New ${TYPE_LABELS[submission.type] || "submission"} from the RedSwan website.`,
    "",
    ...rows.map(([k, v]) => `${prettifyKey(k)}: ${v}`),
    "",
    `Submission type: ${submission.type}`,
    submission.source_url ? `Source page: ${submission.source_url}` : null,
    submission.file ? `Attachment: ${submission.file.name}` : null,
    `Received: ${submission.received_at}`,
    `Reference: ${submission.id}`,
  ].filter(Boolean);

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#64748b;vertical-align:top;white-space:nowrap">${escapeHtml(
          prettifyKey(k),
        )}</td><td style="padding:6px 0;color:#0f172a">${escapeHtml(v)}</td></tr>`,
    )
    .join("");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0f172a">
    <p style="margin:0 0 16px">New <strong>${escapeHtml(
      TYPE_LABELS[submission.type] || "submission",
    )}</strong> from the RedSwan website.</p>
    <table style="border-collapse:collapse;margin:0 0 16px">${htmlRows}</table>
    <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0" />
    <p style="margin:0;font-size:12px;color:#94a3b8">
      Submission type: ${escapeHtml(submission.type)}<br />
      ${submission.source_url ? `Source page: ${escapeHtml(submission.source_url)}<br />` : ""}
      ${submission.file ? `Attachment: ${escapeHtml(submission.file.name)}<br />` : ""}
      Received: ${escapeHtml(submission.received_at)}<br />
      Reference: ${escapeHtml(submission.id)}
    </p>
  </div>`;

  return { text: textLines.join("\n"), html };
}

/**
 * Send an intake submission as an email.
 * @param {object} submission  normalized submission object from the intake route
 * @param {{filename:string,content:Buffer,contentType?:string}[]} [attachments]
 */
export async function sendIntakeEmail(submission, attachments = []) {
  const { from, to } = readConfig();
  const transport = getTransport();
  const { text, html } = buildBodies(submission);

  const replyTo =
    submission.fields?.candidate_email ||
    submission.fields?.email ||
    submission.fields?.contact_email ||
    undefined;

  await transport.sendMail({
    from,
    to,
    replyTo,
    subject: buildSubject(submission),
    text,
    html,
    attachments,
  });
}
