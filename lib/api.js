import "server-only";
import snapshot from "@/data/api-snapshot.json";
import { mapOffering } from "@/lib/offerings";

// Content is served from a local snapshot of the RedSwan public API (data/api-snapshot.json),
// keyed by the exact request path the original site makes.

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function read(key) {
  const entry = snapshot[key];
  if (!entry || !entry.ok) throw new ApiError(entry?.message || "Not found", entry?.status || 404);
  return entry.data;
}

function allPosts() {
  const seen = new Map();
  for (const [key, entry] of Object.entries(snapshot)) {
    if (!key.startsWith("blog/posts") || !entry.ok) continue;
    const items = key.startsWith("blog/posts/slug/") ? [entry.data] : entry.data.items;
    for (const post of items) if (!seen.has(post.slug)) seen.set(post.slug, post);
  }
  return [...seen.values()].sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)));
}

/** GET blog/posts?{params} — params are applied in the same order the original client sends them. */
export function listPosts(params = {}) {
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v != null && String(v) !== "") query.set(k, String(v));
  const qs = query.toString();
  const key = `blog/posts${qs ? `?${qs}` : ""}`;
  if (snapshot[key]) return read(key);

  // Fallback for queries that were not snapshotted: filter locally with the same semantics.
  let items = allPosts();
  if (params.kind) items = items.filter((p) => p.kind === params.kind);
  if (params.category) items = items.filter((p) => (p.categories ?? []).some((c) => c.slug === params.category));
  if (params.tag)
    items = items.filter((p) => (p.tags ?? []).some((t) => t.slug === params.tag || t.name === params.tag));
  const limit = Number(params.limit) || 12;
  const page = Number(params.page) || 1;
  return { items: items.slice((page - 1) * limit, page * limit), total: items.length, page, limit };
}

/** GET blog/posts/slug/{slug} */
export function getPostBySlug(slug) {
  return read(`blog/posts/slug/${slug}`);
}

/** GET blog/categories */
export function listCategories() {
  return read("blog/categories").items;
}

export function listPostSlugs() {
  return Object.keys(snapshot)
    .filter((k) => k.startsWith("blog/posts/slug/") && snapshot[k].ok)
    .map((k) => k.slice("blog/posts/slug/".length));
}

/** GET properties?limit=50&page=n — mapped to offering cards exactly like the original client. */
export function getOfferings() {
  const offerings = [];
  let page = 1;
  let pages = 1;
  while (page <= pages) {
    const data = read(`properties?limit=50&page=${page}`);
    for (const p of data.properties ?? []) offerings.push(mapOffering(p));
    pages = Math.max(1, Number(data.pagination?.pages) || 1);
    page += 1;
  }
  return offerings;
}

/** Gallery photos per offering, from GET properties/slug/{slug} (used by the preview modal). */
export function getOfferingPhotos(offerings, max) {
  const out = {};
  for (const o of offerings) {
    const slug = String(o.slug || o.slot);
    const key = /^\d+$/.test(slug) ? `properties/${slug}` : `properties/slug/${slug}`;
    const detail = snapshot[key]?.ok ? snapshot[key].data : null;
    if (!detail) continue;
    const cover = o.src || String(detail.image || detail.banner_image || "");
    const urls = (detail.images ?? []).map((img) => String(img.url || "")).filter((u) => u && u !== cover);
    out[o.slot] = Array.from(new Set(urls)).slice(0, max);
  }
  return out;
}

/** Site-wide notice banner: latest announcement tagged "notice", else the advisory board announcement. */
export function getNotice() {
  const NOTICE_FALLBACK_SLUG =
    "redswan-digital-real-estate-expands-advisory-board-with-six-institutional-real-estate-and-capital-markets-leaders";
  try {
    const res = listPosts({ kind: "announcement", tag: "notice", limit: 1 });
    if (res?.items?.[0]) return res.items[0];
  } catch {}
  try {
    return getPostBySlug(NOTICE_FALLBACK_SLUG);
  } catch {
    return null;
  }
}
