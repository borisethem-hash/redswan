"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeroVideo, usePageVisible } from "@/components/home/HeroVideo";
import { shuffle } from "@/lib/offerings";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { FeaturedOfferingsSkeleton, LoadingRegion } from "@/components/ui/Skeleton";
import { OfferingPreviewModal } from "@/components/offerings/OfferingPreviewModal";
import { formatPostDate, formatPostMonth, postLink } from "@/lib/blog-format";

export const HERO_SLIDE = {
  tab: "Digitize",
  headline: "Commercial real estate, modernized.",
  subtext: "Convert paper equity into compliant digital share units.",
  video: "/video/hero-downtown.mp4",
  poster: "/assets/video/hero-downtown.jpg",
};

export const DIGITAL_POINTS = [
  {
    title: "Frictionless capital formation",
    body: "Replaces manual wires and PDF signing with a compliant four-step digital onboarding and verification flow.",
  },
  {
    title: "Continuous, accurate records",
    body: "Cap tables and distributions update automatically, replacing periodic manual updates with a live, auditable record.",
  },
  {
    title: "Controlled transfer pathways",
    body: "Eligible transfers through approved channels, subject to holding periods, eligibility and transfer restrictions.",
  },
];

export const ECOSYSTEM_LOGOS = [
  {
    name: "Coinbase",
    img: "/assets/logos/coinbase-flat.png",
    tile: true,
    invert: false,
  },
  {
    name: "Hedera",
    img: "/assets/logos/hedera.webp",
    tile: false,
    invert: false,
  },
  {
    name: "Stellar",
    img: "/assets/logos/stellar.webp",
    tile: false,
    invert: true,
  },
  {
    name: "Colliers",
    img: "/assets/logos/colliers-flat.png",
    tile: true,
    invert: false,
  },
];

export const HERO_SLIDES = [HERO_SLIDE];

export function HomePage({ offerings, announcements, news, offeringPhotos }) {
  const router = useRouter();
  const pageVisible = usePageVisible();
  const [previewSlot, setPreviewSlot] = useState(null);
  // The original picks three random offerings once they load on the client; do the same after mount.
  const [featured, setFeatured] = useState(null);
  useEffect(() => {
    setFeatured(shuffle(offerings).slice(0, 3));
  }, [offerings]);
  const loading = featured === null;
  const openPreview = useCallback((slot) => setPreviewSlot(slot), []);
  const logoTrack = [...ECOSYSTEM_LOGOS, ...ECOSYSTEM_LOGOS, ...ECOSYSTEM_LOGOS, ...ECOSYSTEM_LOGOS];
  const previewOffering = offerings.find((o) => o.slot === previewSlot);
  return (
    <>
      <section
        className="landing-hero"
        style={{
          position: "relative",
          background: "#050814",
          color: "#fff",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
          }}
        >
          {/* Plays regardless of the visitor's reduced-motion setting (the live site pauses it then). */}
          <HeroVideo slides={HERO_SLIDES} activeIndex={0} paused={!pageVisible} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "linear-gradient(90deg,#050814 0%,rgba(5,8,20,.82) 52%,rgba(5,8,20,.35) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(to top,rgba(8,12,22,.88) 0%,rgba(8,12,22,.5) 34%,rgba(8,12,22,.12) 68%,rgba(8,12,22,.04) 100%)",
          }}
        />
        <div
          className="content-wrap"
          style={{
            position: "relative",
            padding: "150px 48px 96px",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              maxWidth: "620px",
            }}
          >
            <h1
              className="serif"
              style={{
                fontSize: "clamp(36px,4.6vw,52px)",
                lineHeight: 1.08,
                color: "#fff",
                margin: "0 0 16px",
              }}
            >
              {HERO_SLIDE.headline}
            </h1>
            <p
              style={{
                fontSize: "clamp(16px,1.5vw,19px)",
                lineHeight: 1.6,
                color: "rgba(255,255,255,.85)",
                maxWidth: "34rem",
                margin: "0 0 30px",
              }}
            >
              {HERO_SLIDE.subtext}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px",
                marginBottom: "28px",
                pointerEvents: "auto",
              }}
            >
              <Button
                variant="light"
                onClick={() => router.push("/investments")}
                style={{
                  height: "48px",
                  padding: "0 28px",
                  fontSize: "14px",
                  fontWeight: 500,
                  boxShadow: "0 4px 12px rgba(0,0,0,.15)",
                }}
              >
                Explore offerings
              </Button>
              <Button
                variant="ghost"
                href="/submit-property"
                style={{
                  height: "48px",
                  padding: "0 28px",
                  fontSize: "14px",
                  fontWeight: 500,
                  background: "rgba(15,23,42,.4)",
                  backdropFilter: "blur(8px)",
                }}
              >
                Submit property
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          background: "var(--rs-white)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "96px 48px",
          }}
        >
          <div
            style={{
              maxWidth: "660px",
              marginBottom: "48px",
            }}
          >
            <h2
              className="serif"
              style={{
                fontSize: "clamp(26px,2.9vw,36px)",
                lineHeight: 1.12,
                margin: 0,
                maxWidth: "24ch",
              }}
            >
              Why institutional real estate is moving digital.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "24px",
            }}
          >
            {DIGITAL_POINTS.map((e) => (
              <article
                key={e.title}
                style={{
                  background: "var(--rs-paper)",
                  border: "1px solid var(--rs-slate-200)",
                  borderRadius: "20px",
                  padding: "30px 28px",
                }}
              >
                <h3
                  className="serif"
                  style={{
                    fontSize: "24px",
                    lineHeight: 1.16,
                    margin: "0 0 12px",
                  }}
                >
                  {e.title}
                </h3>
                <p
                  style={{
                    fontSize: "13.5px",
                    lineHeight: 1.6,
                    color: "var(--rs-slate-500)",
                    margin: 0,
                  }}
                >
                  {e.body}
                </p>
              </article>
            ))}
          </div>
          <div
            className="card-pad-m"
            style={{
              marginTop: "28px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "28px",
              background: "#0F172A",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: "20px",
              padding: "34px 36px",
            }}
          >
            <div
              style={{
                maxWidth: "52ch",
              }}
            >
              <h3
                className="serif"
                style={{
                  fontSize: "26px",
                  lineHeight: 1.18,
                  color: "#fff",
                  margin: "0 0 10px",
                }}
              >
                Dive deeper into how tokenized rails work
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  lineHeight: 1.6,
                  color: "rgba(255,255,255,.62)",
                  margin: 0,
                }}
              >
                Explore our regulatory framework, GP issuance playbooks, and LP liquidity documentation.
              </p>
            </div>
            <Button
              variant="light"
              href="/about/why-tokenization"
              style={{
                flexShrink: 0,
                maxWidth: "100%",
                height: "48px",
                padding: "0 26px",
                fontSize: "13.5px",
                fontWeight: 500,
              }}
            >
              Learn more about digital capital
            </Button>
          </div>
        </div>
      </section>
      <section
        id="about"
        style={{
          position: "relative",
          background: "var(--rs-paper)",
          borderTop: "1px solid var(--rs-slate-200)",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <Photo src="/assets/about-ruby-tower.jpg" alt="" placeholder="Property photography" fit="cover" />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg,rgba(247,248,250,.86) 0%,rgba(247,248,250,.58) 48%,rgba(247,248,250,.28) 100%)",
            }}
          />
        </div>
        <div
          className="content-wrap"
          style={{
            position: "relative",
            zIndex: 1,
            padding: "56px 48px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
          }}
        >
          <div
            style={{
              maxWidth: "720px",
            }}
          >
            <h2
              className="serif"
              style={{
                fontSize: "clamp(26px,2.9vw,34px)",
                lineHeight: 1.3,
                margin: 0,
                maxWidth: "34ch",
              }}
            >
              RedSwan connects sponsors raising capital with investors seeking institutional-grade digital real estate.
            </h2>
          </div>
          <div
            className="shrink-m"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px",
              flexShrink: 0,
            }}
          >
            <Button
              variant="light"
              href="/about"
              style={{
                height: "52px",
                minWidth: "200px",
                padding: "0 32px",
                fontSize: "14.5px",
                fontWeight: 500,
                justifyContent: "center",
              }}
            >
              Our story
            </Button>
            <Button
              variant="ghost"
              href="/about/leadership"
              style={{
                height: "52px",
                minWidth: "200px",
                padding: "0 32px",
                fontSize: "14.5px",
                fontWeight: 500,
                background: "rgba(15,23,42,.34)",
                borderColor: "rgba(15,23,42,.4)",
                backdropFilter: "blur(8px)",
                justifyContent: "center",
              }}
            >
              Meet the team
            </Button>
          </div>
        </div>
      </section>
      <section
        id="investments"
        style={{
          background: "var(--rs-white)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "96px 48px",
          }}
        >
          <div
            style={{
              maxWidth: "640px",
              marginBottom: "56px",
            }}
          >
            <div
              className="eyebrow"
              style={{
                marginBottom: "18px",
              }}
            >
              FEATURED PROPERTIES
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(28px,3.4vw,38px)",
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              Institutional commercial real estate.
            </h2>
          </div>
          {loading ? (
            <LoadingRegion
              label="Loading featured properties…"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                gap: "24px",
              }}
            >
              {[0, 1, 2].map((e) => (
                <FeaturedOfferingsSkeleton key={e} />
              ))}
            </LoadingRegion>
          ) : null}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "24px",
            }}
          >
            {(featured ?? []).map((e) => (
              <article
                key={e.slot}
                onClick={() => openPreview(e.slot)}
                style={{
                  background: "var(--rs-white)",
                  border: "1px solid var(--rs-slate-200)",
                  borderRadius: "12px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16/10",
                    borderRadius: "8px",
                    overflow: "hidden",
                    background: "var(--rs-slate-100)",
                    marginBottom: "18px",
                  }}
                >
                  <Photo src={e.src} alt={e.title} placeholder="Drop property image" />
                  <span
                    className="eyebrow"
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      zIndex: 2,
                      color: "var(--rs-slate-700)",
                      background: "rgba(255,255,255,.86)",
                      backdropFilter: "blur(4px)",
                      border: "1px solid var(--rs-slate-200)",
                      borderRadius: "999px",
                      padding: "5px 11px",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {e.categoryLabel || e.assetClass}
                  </span>
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "19px",
                    margin: "0 0 6px",
                    lineHeight: 1.2,
                  }}
                >
                  {e.title}
                </h3>
                <p
                  style={{
                    fontSize: "12px",
                    lineHeight: 1.5,
                    color: "var(--rs-slate-500)",
                    margin: "0 0 18px",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {e.description}
                </p>
                <div
                  style={{
                    marginBottom: "20px",
                  }}
                >
                  {[
                    {
                      k: "Asset class",
                      v: e.assetClass,
                    },
                    {
                      k: "Location",
                      v: e.location,
                      mono: true,
                    },
                    {
                      k: "Eligibility",
                      v: "Accredited",
                    },
                  ].map((e) => (
                    <div
                      key={e.k}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        padding: "9px 0",
                        borderBottom: "1px solid var(--rs-slate-100)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          color: "var(--rs-slate-500)",
                        }}
                      >
                        {e.k}
                      </span>
                      <span
                        className={e.mono ? "rs-mono" : undefined}
                        style={{
                          fontSize: "12.5px",
                          fontWeight: 500,
                        }}
                      >
                        {e.v}
                      </span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="hair"
                  onClick={(t) => {
                    t.stopPropagation();
                    openPreview(e.slot);
                  }}
                  style={{
                    marginTop: "auto",
                    height: "42px",
                    padding: "0 18px",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                >
                  View deal terms
                </Button>
              </article>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "48px",
            }}
          >
            <Button
              variant="dark"
              href="/investments"
              style={{
                height: "52px",
                padding: "0 34px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Explore all offerings
            </Button>
          </div>
        </div>
      </section>
      {previewOffering && (
        <OfferingPreviewModal
          offering={previewOffering}
          photos={offeringPhotos[previewOffering.slot]}
          onClose={() => setPreviewSlot(null)}
          onUnlock={() => router.push("/schedule-call")}
          unlockLabel="Unlock deal terms"
        />
      )}
      <section
        id="submit-property"
        style={{
          background: "var(--rs-white)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "0 32px",
          }}
        >
          <div
            className="band-pad-m"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "16px",
              background: "#E11D48",
              backgroundImage:
                "linear-gradient(90deg,rgba(15,23,42,.45) 0%,rgba(15,23,42,.12) 100%), url('/assets/sponsor-ruby-frame.png')",
              backgroundSize: "cover",
              backgroundPosition: "center right",
              margin: "32px 0",
              padding: "96px 48px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "48px",
            }}
          >
            <div
              style={{
                maxWidth: "720px",
              }}
            >
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(34px,4vw,48px)",
                  lineHeight: 1.08,
                  color: "#fff",
                  margin: "0 0 16px",
                }}
              >
                Tokenize your property or portfolio.
              </h2>
              <p
                style={{
                  fontSize: "16.5px",
                  lineHeight: 1.62,
                  color: "rgba(255,255,255,.9)",
                  margin: 0,
                  maxWidth: "36rem",
                }}
              >
                Access capital channels built on regulated digital issuance, purpose built for real estate.
              </p>
            </div>
            <div
              className="shrink-m"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "14px",
                flexShrink: 0,
              }}
            >
              <Button
                variant="light"
                href="/submit-property"
                style={{
                  height: "50px",
                  minWidth: "200px",
                  padding: "0 28px",
                  fontSize: "14px",
                  fontWeight: 500,
                  justifyContent: "center",
                }}
              >
                Submit a property
              </Button>
              <Button
                variant="ghost"
                href="/about/why-tokenization#for-sponsors"
                style={{
                  height: "50px",
                  minWidth: "200px",
                  padding: "0 28px",
                  fontSize: "14px",
                  fontWeight: 500,
                  justifyContent: "center",
                }}
              >
                Why tokenize
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section
        id="ecosystem"
        style={{
          background: "var(--rs-paper)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "96px 48px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            className="eyebrow"
            style={{
              marginBottom: "20px",
            }}
          >
            Ecosystem Partnerships
          </div>
          <h2
            className="serif"
            style={{
              fontSize: "clamp(28px,3.4vw,40px)",
              lineHeight: 1.15,
              margin: "0 0 44px",
              maxWidth: "24ch",
            }}
          >
            Best in class infrastructure and blockchain alliances.
          </h2>
          <div
            className="marquee"
            style={{
              marginBottom: "44px",
            }}
          >
            <div className="marquee-track">
              {logoTrack.map((e, t) => (
                <div key={`${e.name}-${t}`} className="logo-cell">
                  <img
                    src={e.img}
                    alt={e.name}
                    decoding="async"
                    className={[e.tile && "tile", e.invert && "invert"].filter(Boolean).join(" ") || undefined}
                  />
                </div>
              ))}
            </div>
          </div>
          <Button
            variant="dark"
            href="/ecosystem"
            style={{
              height: "50px",
              padding: "0 28px",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            View ecosystem
          </Button>
        </div>
      </section>
      <section
        style={{
          background: "var(--rs-ink)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "96px 48px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "72px",
          }}
        >
          <div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(28px,3.4vw,36px)",
                lineHeight: 1.1,
                color: "#fff",
                margin: "0 0 28px",
              }}
            >
              Company announcements.
            </h2>
            <Button
              variant="light"
              href="/about/announcements"
              style={{
                height: "46px",
                padding: "0 24px",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              View all announcements
            </Button>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            {announcements.map((e) => (
              <Link
                key={e.id}
                href={`/about/news/${e.slug}`}
                style={{
                  display: "block",
                  textDecoration: "none",
                  padding: "24px 0",
                  borderTop: "1px solid rgba(255,255,255,.14)",
                }}
              >
                <div
                  className="rs-mono"
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,.5)",
                    marginBottom: "8px",
                  }}
                >
                  {formatPostDate(e.published_at)}
                </div>
                <div
                  className="serif"
                  style={{
                    fontSize: "20px",
                    color: "#fff",
                    lineHeight: 1.25,
                    marginBottom: "10px",
                  }}
                >
                  {e.title}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#F2606C",
                  }}
                >
                  Read more
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section
        style={{
          background: "var(--rs-paper)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "96px 48px",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "52px",
            }}
          >
            <h2
              className="serif"
              style={{
                fontSize: "clamp(28px,3.4vw,36px)",
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              RedSwan in the news.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "24px",
            }}
          >
            {news.map((e) => {
              let t = postLink(e),
                n = (
                  <>
                    <div
                      style={{
                        height: "34px",
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "24px",
                        paddingBottom: "24px",
                        borderBottom: "1px solid var(--rs-slate-100)",
                        width: "100%",
                      }}
                    >
                      <span
                        className="serif"
                        style={{
                          fontSize: "20px",
                          color: "var(--rs-slate-700)",
                        }}
                      >
                        {e.outlet || e.categories?.[0]?.name || "RedSwan"}
                      </span>
                    </div>
                    <div
                      className="serif"
                      style={{
                        fontSize: "19px",
                        lineHeight: 1.28,
                        marginBottom: "10px",
                      }}
                    >
                      {e.title}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--rs-slate-400)",
                      }}
                    >
                      {formatPostMonth(e.published_at)}
                    </div>
                  </>
                );
              return t.external ? (
                <a
                  key={e.id}
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    textDecoration: "none",
                    background: "var(--rs-white)",
                    border: "1px solid var(--rs-slate-200)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    padding: "32px",
                  }}
                >
                  {n}
                </a>
              ) : (
                <Link
                  key={e.id}
                  href={t.href}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    textDecoration: "none",
                    background: "var(--rs-white)",
                    border: "1px solid var(--rs-slate-200)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    padding: "32px",
                  }}
                >
                  {n}
                </Link>
              );
            })}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "52px",
            }}
          >
            <Button
              variant="dark"
              href="/about/news"
              style={{
                height: "50px",
                padding: "0 30px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              View all news
            </Button>
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          background: "var(--rs-white)",
          borderTop: "1px solid var(--rs-slate-200)",
          overflow: "hidden",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "44px 48px",
          }}
        >
          <div
            className="card-pad-m"
            style={{
              padding: "40px 44px",
              border: "1px solid var(--rs-red)",
              borderRadius: "20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "40px",
            }}
          >
            <div
              style={{
                maxWidth: "48ch",
              }}
            >
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(26px,3vw,34px)",
                  lineHeight: 1.1,
                  margin: "0 0 14px",
                }}
              >
                Stay current on regulated digital real estate.
              </h2>
            </div>
            <div
              className="shrink-m"
              style={{
                flexShrink: 0,
                maxWidth: "340px",
              }}
            >
              <Button
                variant="dark"
                onClick={() => router.push("/contact")}
                style={{
                  height: "50px",
                  padding: "0 28px",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                Create account
              </Button>
              <p
                style={{
                  fontSize: "11.5px",
                  lineHeight: 1.55,
                  color: "#64748B",
                  margin: "14px 0 0",
                }}
              >
                A free account subscribes you to updates and gives you access to high level portfolio information.
                Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
