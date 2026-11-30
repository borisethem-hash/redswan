// Client-side submission for the contact, sponsor intake, partner and careers forms.
// Posts to this app's own /api/intake route (see app/api/intake/route.js).

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function postIntake(body) {
  const isForm = body instanceof FormData;
  const res = await fetch("/api/intake", {
    method: "POST",
    headers: isForm ? undefined : { "Content-Type": "application/json" },
    body: isForm ? body : JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.success !== true) {
    throw new ApiError(json?.message || json?.error || "Request failed", res.status || 400, json?.errors);
  }
  return json.data;
}

export async function submitIntake(type, fields, options) {
  const sourceUrl = options?.sourceUrl ?? (typeof window !== "undefined" ? window.location.href : "");
  const file = options?.file;
  if (file) {
    const form = new FormData();
    form.append("type", type);
    form.append("source_url", sourceUrl);
    if (options?.captchaToken) form.append("captcha_token", options.captchaToken);
    for (const [key, value] of Object.entries(fields)) {
      if (value == null) continue;
      form.append(key, typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    form.append("file", file);
    return postIntake(form);
  }
  return postIntake({ type, source_url: sourceUrl, captcha_token: options?.captchaToken, ...fields });
}
