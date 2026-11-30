"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { formatPostDate, postLink, postSourceLabel } from "@/lib/blog-format";
import { PostImage } from "@/components/ui/PostImage";
import { Button } from "@/components/ui/Button";
export function NewsPage({ posts, categories }) {
  // Same filtering the original applies to GET blog/posts?category=news&limit=50 and GET blog/categories.
  let newsPosts = useMemo(() => posts.filter((e) => e.kind !== "announcement"), [posts]),
    topicCategories = useMemo(() => {
      let o = new Set(newsPosts.flatMap((e) => (e.categories ?? []).map((e) => e.slug)));
      return categories.filter((e) => !["announcements", "news"].includes(e.slug) && o.has(e.slug));
    }, [newsPosts, categories]),
    [activeFilter, setActiveFilter] = useState("all");
  let filters = useMemo(
      () => [
        {
          id: "all",
          label: "All coverage",
        },
        ...topicCategories.map((e) => ({
          id: e.slug,
          label: e.name,
        })),
      ],
      [topicCategories],
    ),
    visiblePosts = newsPosts.filter(
      (e) =>
        activeFilter === "all" || (e.categories ?? []).some((e) => e.slug === activeFilter || e.name === activeFilter),
    );
  return (
    <>
      <PageHero
        variant="dark-photo"
        imageSrc="/assets/news-hero-skyline.jpg"
        eyebrow="Newsroom"
        title="RedSwan in the news."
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
              paddingBottom: "26px",
              marginBottom: "32px",
              borderBottom: "1px solid var(--rs-slate-200)",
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
              No published posts yet.
            </p>
          ) : null}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "20px",
            }}
          >
            {visiblePosts.map((e) => {
              let t = postLink(e),
                n = (
                  <>
                    <PostImage
                      src={e.featured_image_url}
                      height="140px"
                      style={{
                        margin: "-26px -24px 18px",
                        borderRadius: "19px 19px 0 0",
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        marginBottom: "14px",
                      }}
                    >
                      <span
                        className="rs-mono"
                        style={{
                          fontSize: "10px",
                          fontWeight: 600,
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
                        {formatPostDate(e.published_at)}
                      </span>
                    </div>
                    {e.outlet ? (
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          marginBottom: "8px",
                        }}
                      >
                        {e.outlet}
                      </div>
                    ) : null}
                    <h2
                      className="serif"
                      style={{
                        fontSize: "21px",
                        lineHeight: 1.2,
                        margin: "0 0 12px",
                        flex: 1,
                      }}
                    >
                      {e.title}
                    </h2>
                    {e.excerpt ? (
                      <p
                        style={{
                          fontSize: "13px",
                          lineHeight: 1.55,
                          color: "var(--rs-slate-500)",
                          margin: "0 0 16px",
                        }}
                      >
                        {e.excerpt}
                      </p>
                    ) : null}
                    <span
                      className="pill pill-light"
                      style={{
                        height: "36px",
                        padding: "0 18px",
                        fontSize: "12px",
                        fontWeight: 500,
                        alignSelf: "flex-start",
                        display: "inline-flex",
                        alignItems: "center",
                      }}
                    >
                      {t.external ? "Read coverage" : "Read article"}
                    </span>
                  </>
                );
              return t.external ? (
                <a
                  key={e.id}
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-card"
                  style={{
                    padding: "26px 24px",
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {n}
                </a>
              ) : (
                <Link
                  key={e.id}
                  href={t.href}
                  className="about-card"
                  style={{
                    padding: "26px 24px",
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {n}
                </Link>
              );
            })}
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
              href="/about/announcements"
              style={{
                height: "46px",
                padding: "0 26px",
                fontSize: "13.5px",
                fontWeight: 500,
              }}
            >
              Company announcements
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
