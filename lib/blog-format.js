export function formatPostDate(e) {
  if (!e) return "";
  let t = new Date(e);
  return Number.isNaN(t.getTime())
    ? String(e)
    : t.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export function formatPostMonth(e) {
  if (!e) return "";
  let t = new Date(e);
  return Number.isNaN(t.getTime())
    ? String(e)
    : t.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
}

export function safeImageUrl(value) {
  const url = (value ?? "").trim();
  if (!url) return "";
  // Root-relative paths are local media; absolute URLs must be http(s).
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
  } catch {
    return "";
  }
}

export function postSourceLabel(e) {
  if (e.outlet) return e.outlet;
  let t = e.categories ?? [];
  return t.find((e) => !["news", "announcements"].includes(e.slug))?.name || t[0]?.name || e.kind;
}

export function postLink(e) {
  return e.kind === "press" &&
    e.external_url &&
    (!e.body ||
      !String(e.body)
        .replace(/<[^>]+>/g, "")
        .trim())
    ? {
        href: e.external_url,
        external: true,
      }
    : {
        href: `/about/news/${e.slug}`,
        external: false,
      };
}
