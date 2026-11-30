"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { formatPostMonth, postSourceLabel } from "@/lib/blog-format";
import { Button } from "@/components/ui/Button";
export const DEFAULT_ANNOUNCEMENT_FILTERS = [
  {
    id: "all",
    label: "All announcements",
  },
  {
    id: "regulatory",
    label: "Regulatory",
  },
  {
    id: "deal-close",
    label: "Deal Close",
  },
  {
    id: "platform-update",
    label: "Platform Update",
  },
];
export function AnnouncementsPage({ posts }) {
  let e = posts,
    [activeFilter, setActiveFilter] = useState("all");
  let filters = useMemo(() => {
      let t = new Map();
      for (let n of e)
        for (let e of n.categories ?? []) if (!["announcements", "news"].includes(e.slug)) t.set(e.slug, e.name);
      return t.size === 0
        ? DEFAULT_ANNOUNCEMENT_FILTERS
        : [
            {
              id: "all",
              label: "All announcements",
            },
            ...Array.from(t.entries()).map(([e, t]) => ({
              id: e,
              label: t,
            })),
          ];
    }, [e]),
    visiblePosts = e.filter(
      (e) =>
        activeFilter === "all" || (e.categories ?? []).some((e) => e.slug === activeFilter || e.name === activeFilter),
    );
  return (
    <>
      <PageHero
        variant="dark-photo"
        imageSrc="/assets/announcements-hero.jpg"
        eyebrow="Press Releases"
        title="Company announcements."
      />
      <section
        style={{
          background: "var(--rs-white)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "56px 48px 96px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "32px",
            }}
          >
            {filters.map((e) => (
              <button
                key={e.id}
                type="button"
                className={`chip${activeFilter === e.id ? " active" : ""}`}
                onClick={() => setActiveFilter(e.id)}
              >
                {e.label}
              </button>
            ))}
          </div>
          {visiblePosts.length === 0 ? (
            <p
              style={{
                color: "var(--rs-slate-500)",
              }}
            >
              No announcements published yet.
            </p>
          ) : null}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            {visiblePosts.map((e) => (
              <Link
                key={e.id}
                href={`/about/news/${e.slug}`}
                style={{
                  display: "block",
                  textAlign: "left",
                  textDecoration: "none",
                  borderTop: "1px solid var(--rs-slate-200)",
                  padding: "24px 0",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "12px",
                    alignItems: "center",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    className="rs-mono"
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--rs-red)",
                    }}
                  >
                    {postSourceLabel(e)}
                  </span>
                  <span
                    className="rs-mono"
                    style={{
                      fontSize: "11px",
                      color: "var(--rs-slate-400)",
                    }}
                  >
                    {formatPostMonth(e.published_at)}
                  </span>
                </div>
                <div
                  className="serif"
                  style={{
                    fontSize: "20px",
                    lineHeight: 1.25,
                    marginBottom: "8px",
                    color: "var(--rs-ink)",
                  }}
                >
                  {e.title}
                </div>
                {e.excerpt ? (
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.55,
                      color: "var(--rs-slate-500)",
                      margin: 0,
                      maxWidth: "72ch",
                    }}
                  >
                    {e.excerpt}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
          <div
            style={{
              marginTop: "48px",
              paddingTop: "32px",
              borderTop: "1px solid var(--rs-slate-200)",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="dark"
              href="/about/news"
              style={{
                height: "46px",
                padding: "0 26px",
                fontSize: "13.5px",
                fontWeight: 500,
              }}
            >
              All news
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
