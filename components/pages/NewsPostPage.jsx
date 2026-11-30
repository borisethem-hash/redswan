import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { formatPostDate, postLink, postSourceLabel } from "@/lib/blog-format";
import { PostImage } from "@/components/ui/PostImage";
export function NewsPostPage({ post }) {
  let article = post;
  if (!article)
    return (
      <section
        style={{
          background: "var(--rs-paper)",
          minHeight: "50vh",
          padding: "64px 24px",
        }}
      >
        <div
          className="content-wrap"
          style={{
            maxWidth: "640px",
            textAlign: "center",
          }}
        >
          <h1
            className="serif"
            style={{
              fontSize: "28px",
              marginBottom: "12px",
            }}
          >
            Post not found.
          </h1>
          <Button
            variant="dark"
            href="/about/news"
            style={{
              height: "42px",
              padding: "0 20px",
            }}
          >
            Back to news
          </Button>
        </div>
      </section>
    );
  let isExternalOnly =
    article.kind === "press" &&
    article.external_url &&
    (!article.body ||
      !String(article.body)
        .replace(/<[^>]+>/g, "")
        .trim());
  return (
    <section
      style={{
        background: "var(--rs-paper)",
        padding: "48px 24px 96px",
      }}
    >
      <div
        className="content-wrap"
        style={{
          maxWidth: "900px",
        }}
      >
        <Link
          href="/about/news"
          style={{
            display: "inline-flex",
            marginBottom: "28px",
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--rs-slate-500)",
            textDecoration: "none",
          }}
        >
          ← All news
        </Link>
        <article
          style={{
            background: "#fff",
            border: "1px solid var(--rs-slate-200)",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div
            style={{
              padding: "clamp(28px,4vw,48px)",
            }}
          >
            <header data-hero>
              <div
                className="rs-mono"
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--rs-red)",
                  marginBottom: "12px",
                }}
              >
                {postSourceLabel(article)}
                {article.published_at ? ` · ${formatPostDate(article.published_at)}` : ""}
              </div>
              <h1
                className="serif"
                style={{
                  fontSize: "clamp(28px,4vw,40px)",
                  lineHeight: 1.15,
                  margin: "0 0 14px",
                }}
              >
                {article.title}
              </h1>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--rs-slate-500)",
                  marginBottom: "22px",
                }}
              >
                {article.author_name ? `By ${article.author_name}` : null}
                {article.outlet ? (article.author_name ? ` · ${article.outlet}` : article.outlet) : null}
              </div>
              {(article.tags ?? []).length > 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "28px",
                  }}
                >
                  {article.tags.map((e) => (
                    <span
                      key={e.id}
                      className="rs-mono"
                      style={{
                        fontSize: "10px",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--rs-slate-500)",
                        background: "var(--rs-slate-100)",
                        borderRadius: "999px",
                        padding: "5px 10px",
                      }}
                    >
                      {e.name}
                    </span>
                  ))}
                </div>
              ) : null}
              <PostImage
                src={article.featured_image_url}
                alt={article.title}
                height="min(240px, 45vw)"
                style={{
                  borderRadius: "14px",
                  marginBottom: "28px",
                }}
                priority={true}
              />
            </header>
            {isExternalOnly ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "24px 0 8px",
                }}
              >
                {article.excerpt ? (
                  <p
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.65,
                      color: "var(--rs-slate-600)",
                      margin: "0 0 24px",
                    }}
                  >
                    {article.excerpt}
                  </p>
                ) : null}
                <a
                  href={article.external_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill pill-dark"
                  style={{
                    height: "46px",
                    padding: "0 26px",
                    display: "inline-flex",
                    alignItems: "center",
                    textDecoration: "none",
                  }}
                >
                  Read full coverage
                </a>
              </div>
            ) : (
              <div
                className="doc blog-body"
                dangerouslySetInnerHTML={{
                  __html: article.body || "",
                }}
              />
            )}
          </div>
        </article>
        {(article.related ?? []).length > 0 ? (
          <div
            style={{
              marginTop: "48px",
            }}
          >
            <div
              className="eyebrow"
              style={{
                marginBottom: "16px",
              }}
            >
              Related
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                gap: "16px",
              }}
            >
              {article.related.map((e) => {
                let t = postLink(e),
                  n = (
                    <>
                      <div
                        className="rs-mono"
                        style={{
                          fontSize: "10px",
                          color: "var(--rs-red)",
                          marginBottom: "8px",
                          textTransform: "uppercase",
                        }}
                      >
                        {postSourceLabel(e)}
                      </div>
                      <div
                        className="serif"
                        style={{
                          fontSize: "18px",
                          lineHeight: 1.25,
                        }}
                      >
                        {e.title}
                      </div>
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
                      padding: "20px",
                      textDecoration: "none",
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
                      padding: "20px",
                      textDecoration: "none",
                    }}
                  >
                    {n}
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
