"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";

export const TEAM = [
  {
    id: "ed-nwokedi",
    slot: "team-ed",
    src: "/assets/team-ed-nwokedi.png",
    name: "Ed Nwokedi",
    title: "Founder & CEO",
    cat: "executive",
    categoryLabel: "Executive Leadership",
    licenses: ["Series 22", "Series 63"],
    linkedin: "https://www.linkedin.com/in/edwardnwokedi/",
    bio: "Over 20 years in commercial real estate and capital markets. Formerly Executive Director at Cushman & Wakefield, where he oversaw $2.7 billion in Texas multifamily transactions.",
  },
  {
    id: "don-oparah",
    slot: "team-don",
    src: "/assets/team-don-oparah.png",
    name: "Don Oparah",
    title: "Co-Founder & CTO",
    cat: "executive",
    categoryLabel: "Executive Leadership",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/donoparah/",
    bio: "Over 20 years of experience in enterprise and startup technology. PhD in IT from the University of Cambridge, UK.",
  },
  {
    id: "martha-theus",
    slot: "team-martha",
    src: "/assets/team-martha-theus.png",
    name: "Martha Theus",
    title: "President, RedSwan Markets",
    cat: "brokerage",
    categoryLabel: "Broker-Dealer Leadership",
    licenses: ["Series 7", "Series 14", "Series 24", "Series 27", "Series 66", "Series 79"],
    linkedin: "https://www.linkedin.com/in/marthatheus/",
    bio: "Over 40 years of experience in financial accounting, internal control, and compliance. Licensed CPA in California.",
  },
  {
    id: "charles-smulevitz",
    slot: "team-charles",
    src: "/assets/team-charles-smulevitz.png",
    name: "Charles Smulevitz",
    title: "Compliance Officer, RedSwan Markets",
    cat: "brokerage",
    categoryLabel: "Broker-Dealer Compliance",
    licenses: [
      "Series 4",
      "Series 7",
      "Series 24",
      "Series 28",
      "Series 53",
      "Series 55",
      "Series 66",
      "Series 79",
      "Series 87",
      "Series 99",
    ],
    linkedin: "https://www.linkedin.com/in/compliance-and-finop-advisory/",
    bio: "Specializing in FINRA rules, SEC compliance, and regulatory oversight. Over 15 years in financial services compliance.",
  },
  {
    id: "fatai-ogunwale",
    slot: "team-fatai",
    src: "/assets/team-fatai-ogunwale.png",
    name: "Fatai Tunde Ogunwale",
    title: "Africa Country Manager",
    cat: "operations",
    categoryLabel: "Regional Operations",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/tunde-olasunkanmi-530a2428/",
    bio: "Over a decade of experience in real estate and project management across emerging markets. Postgraduate Data Science credentials from McCombs Business School, UT Austin.",
  },
  {
    id: "kellie-harvell",
    slot: "team-kellie",
    src: "/assets/team-kellie-harvell.png",
    name: "Kellie Harvell",
    title: "Marketing Director",
    cat: "operations",
    categoryLabel: "Marketing & Communications",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/kellieharvell/",
    bio: "Directing strategic brand positioning, digital campaigns, and distribution alignment for commercial real estate tokenization initiatives.",
  },
  {
    id: "hezekiah-adeyemi",
    slot: "team-hezekiah",
    src: "/assets/team-hezekiah-adeyemi.png",
    name: "Hezekiah Adeyemi",
    title: "Senior Software Engineer",
    cat: "operations",
    categoryLabel: "Technology Operations",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/adeyemi-olubunmi/",
    bio: "Engineering digital asset platform features, smart contract integrations, and robust portal architectures for institutional investors and sponsors.",
  },
  {
    id: "chidera-simeon",
    slot: "team-chidera",
    src: "/assets/team-chidera-simeon.png",
    name: "Chidera Simeon",
    title: "Customer Relations",
    cat: "operations",
    categoryLabel: "Client Operations",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/precious-chiderah-simeon-343b66286/",
    bio: "Managing client onboarding, account verification support, and investor communications across active platform offerings.",
  },
  {
    id: "adam-doerr",
    slot: "team-adam",
    src: "/assets/team-adam-doerr.png",
    name: "Adam Doerr",
    title: "Business Development",
    cat: "bd_analytics",
    categoryLabel: "Business Development & Analysis",
    licenses: ["Series 7", "Series 66"],
    linkedin: "https://www.linkedin.com/in/adamgdoerr/",
    bio: "Advisor specializing in digital asset capital formation, sponsor distribution, and alternative private market structures. Institutional background across capital markets and digital platforms.",
  },
  {
    id: "hunter-canales",
    slot: "team-hunter",
    src: "/assets/team-hunter-canales.png",
    name: "Hunter Canales",
    title: "Business Development Manager",
    cat: "bd_analytics",
    categoryLabel: "Business Development & Analysis",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/hunter-canales/",
    bio: "Assisting sponsors and institutional clients with asset onboarding, data room structures, and tokenized transition workflows.",
  },
  {
    id: "gabriel-nwokedi",
    slot: "team-gabriel",
    src: "/assets/team-gabriel-nwokedi.png",
    name: "Gabriel Nwokedi",
    title: "Business Development",
    cat: "bd_analytics",
    categoryLabel: "Business Development & Analysis",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/gabrielnwokedi/",
    bio: "Facilitating commercial property diligence collection, digital asset structuring, and onboarding execution.",
  },
  {
    id: "patrick-goulding",
    slot: "team-patrick",
    src: "/assets/team-patrick-goulding.png",
    name: "Patrick Goulding",
    title: "Advisory Board Member",
    cat: "advisory",
    categoryLabel: "Advisory Board",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/patrick-goulding-0309aa6/",
    bio: "Seasoned international real estate executive with extensive institutional experience including senior roles at Schroders, Lend Lease, ING, and Morgan Stanley.",
  },
  {
    id: "alistair-smith",
    slot: "team-alistair",
    src: "/assets/team-alistair-smith.png",
    name: "Alistair T H Smith",
    title: "Advisory Board Member",
    cat: "advisory",
    categoryLabel: "Advisory Board",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/alistair-t-h-smith-bsc-mrics/",
    bio: "Former Head of Real Estate at Border to Coast Pensions Partnership, with more than $60 billion in assets under management, and former Head of Property Investment Management at Aberdeen Standard Investments.",
  },
  {
    id: "ashleigh-simpson",
    slot: "team-ashleigh",
    src: "/assets/team-ashleigh-simpson.png",
    name: "Ashleigh R. Simpson",
    title: "Advisory Board Member",
    cat: "advisory",
    categoryLabel: "Advisory Board",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/ashleighrayburnsimpson/",
    bio: "Chief Investment Officer at Ancona. Over 25 years of experience in real estate investment and portfolio management, executing over $8 billion in private transactions.",
  },
  {
    id: "erica-henning",
    slot: "team-erica",
    src: "/assets/team-erica-henning.png",
    name: "Erica S. Henning",
    title: "Advisory Board Member",
    cat: "advisory",
    categoryLabel: "Advisory Board",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/ericashenning",
    bio: "Institutional real estate executive with a 20 year track record spanning more than $2 billion in principal investments. Holds an MBA from The Wharton School.",
  },
  {
    id: "josep-camacho",
    slot: "team-josep",
    src: "/assets/team-josep-camacho.png",
    name: "Josep Camacho",
    title: "Advisory Board Member",
    cat: "advisory",
    categoryLabel: "Advisory Board",
    licenses: [],
    linkedin: "https://www.linkedin.com/in/josep-m-camacho-cabiscol-mrics-phd-4131824/",
    bio: "Senior advisor and former executive with more than 25 years at the intersection of institutional capital and governance. Former board member of European listed REITs.",
  },
  {
    id: "keith-misner",
    slot: "team-keith",
    src: "/assets/team-keith-misner.png",
    name: "Keith T. Misner",
    title: "Advisory Board Member",
    cat: "advisory",
    categoryLabel: "Advisory Board",
    licenses: ["Series 82", "Series 63"],
    linkedin: "https://www.linkedin.com/in/keithtmisner/",
    bio: "Nationally recognized leader in commercial real estate with over 35 years of experience across institutional property sales and asset management.",
  },
];

export const TEAM_FILTERS = [
  {
    id: "all",
    label: "All Team & Advisors",
  },
  {
    id: "executive",
    label: "Executive Leadership",
  },
  {
    id: "brokerage",
    label: "Broker-Dealer & Capital Markets",
  },
  {
    id: "operations",
    label: "Operations & Regional",
  },
  {
    id: "bd_analytics",
    label: "Business Development & Analysis",
  },
  {
    id: "advisory",
    label: "Advisory Board",
  },
];

export function LeadershipPage() {
  let [e, t] = useState("all"),
    [n, r] = useState(null);
  useEffect(() => {
    let e = (e) => {
      if (e.key === "Escape") r(null);
    };
    document.addEventListener("keydown", e);
    return () => document.removeEventListener("keydown", e);
  }, []);
  let i = useMemo(() => TEAM.filter((t) => e === "all" || t.cat === e), [e]),
    a = useMemo(
      () =>
        TEAM_FILTERS.filter((e) => e.id !== "all")
          .map((e) => ({
            id: e.id,
            label: e.label,
            members: i
              .filter((t) => t.cat === e.id)
              .slice()
              .sort((e, t) => e.name.localeCompare(t.name)),
          }))
          .filter((e) => e.members.length > 0),
      [i],
    );
  return (
    <>
      <PageHero
        variant="dark-photo"
        imageSrc="/assets/hero-boardroom-skyline.jpg"
        imageOpacity={0.45}
        title="Institutional capital markets and real estate leadership."
        lede={
          <p
            style={{
              fontSize: "15.5px",
              lineHeight: 1.68,
              color: "rgba(255,255,255,.78)",
              margin: 0,
              maxWidth: "60ch",
            }}
          >
            Combining decades of commercial real estate execution, FINRA broker dealer supervision, and digital asset
            technology infrastructure.
          </p>
        }
      />
      <section
        id="team"
        style={{
          background: "var(--rs-paper)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "48px 48px 88px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              paddingBottom: "20px",
              marginBottom: "32px",
              borderBottom: "1px solid var(--rs-slate-200)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              {TEAM_FILTERS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="layer"
                  data-on={e === n.id ? "true" : undefined}
                  onClick={() => t(n.id)}
                >
                  {n.label}
                </button>
              ))}
            </div>
            <span
              className="rs-mono"
              style={{
                fontSize: "11px",
                color: "var(--rs-slate-400)",
                whiteSpace: "nowrap",
              }}
            >
              {"Showing "}
              {i.length} {i.length === 1 ? "member" : "members"}
            </span>
          </div>
          {a.map((e) => (
            <div
              key={e.id}
              style={{
                marginBottom: "36px",
              }}
            >
              <h4
                className="rs-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--rs-slate-500)",
                  margin: "0 0 16px",
                }}
              >
                {e.label}
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 268px), 1fr))",
                  gap: "22px",
                  alignItems: "start",
                }}
              >
                {e.members.map((e) => (
                  <article key={e.id} className="tcard" onClick={() => r(e)}>
                    <div>
                      <div
                        style={{
                          position: "relative",
                          aspectRatio: "4/3",
                          background: "var(--rs-slate-100)",
                          borderBottom: "1px solid var(--rs-slate-200)",
                          overflow: "hidden",
                        }}
                      >
                        <div className="shot">
                          <Photo src={e.src} alt={e.name} placeholder="Drop headshot" />
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "20px 20px 0",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            gap: "10px",
                            marginBottom: "4px",
                          }}
                        >
                          <h3
                            className="serif"
                            style={{
                              fontSize: "22px",
                              lineHeight: 1.14,
                              color: "var(--rs-ink)",
                              margin: 0,
                            }}
                          >
                            {e.name}
                          </h3>
                          <a
                            href={e.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="LinkedIn profile"
                            aria-label={`${e.name} LinkedIn profile`}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              flexShrink: 0,
                              marginTop: "3px",
                              color: "var(--rs-slate-400)",
                              display: "inline-flex",
                              transition: "color 160ms",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = "var(--rs-ink)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = "var(--rs-slate-400)";
                            }}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.5 9.5h5V21h-5V9.5Zm7 0h4.8v1.6h.07a5.3 5.3 0 0 1 4.73-2.5c3.4 0 4.4 2.1 4.4 5.4V21h-5v-5.6c0-1.4-.5-2.4-1.8-2.4-1.1 0-1.9.8-2.2 1.6V21h-5V9.5Z" />
                            </svg>
                          </a>
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "11.5px",
                            fontWeight: 500,
                            letterSpacing: "0.01em",
                            color: "var(--rs-red)",
                            marginBottom: "10px",
                          }}
                        >
                          {e.title}
                        </div>
                        <div className="tcard-reveal">
                          <p
                            style={{
                              fontSize: "12.5px",
                              lineHeight: 1.6,
                              color: "var(--rs-slate-500)",
                              margin: "0 0 4px",
                              display: "-webkit-box",
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {e.bio}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "16px 20px 20px",
                        marginTop: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                      }}
                    >
                      <span
                        className="rs-mono bio-cue"
                        style={{
                          flexShrink: 0,
                          fontSize: "10.5px",
                          fontWeight: 600,
                        }}
                      >
                        {"Bio →"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p
            style={{
              fontSize: "12px",
              lineHeight: 1.65,
              color: "var(--rs-slate-400)",
              margin: "36px 0 0",
              maxWidth: "100ch",
            }}
          >
            Advisory board members serve in a non executive capacity. Prior firm affiliations are stated for background
            only and do not imply endorsement by those firms. Registered representative activity is conducted through
            RedSwan Markets, LLC, a member of FINRA.
          </p>
        </div>
      </section>
      {n && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leadership-bio-heading"
          onClick={() => r(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 90,
            background: "rgba(15,23,42,.5)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 24px",
          }}
          className="overlay-m"
        >
          <div
            className="rise"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "680px",
              maxHeight: "86vh",
              background: "var(--rs-white)",
              border: "1px solid var(--rs-slate-200)",
              borderRadius: "20px",
              boxShadow: "0 24px 64px rgba(15,23,42,.18)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <button
              type="button"
              onClick={() => r(null)}
              aria-label="Close"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                zIndex: 5,
                width: "32px",
                height: "32px",
                borderRadius: "999px",
                background: "var(--rs-white)",
                border: "1px solid var(--rs-slate-200)",
                color: "var(--rs-slate-500)",
                fontSize: "15px",
                lineHeight: 1,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ×
            </button>
            <div
              className="mscroll inset-m"
              style={{
                overflowY: "auto",
                padding: "32px 34px 28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "22px",
                  alignItems: "flex-start",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "132px",
                    height: "132px",
                    flexShrink: 0,
                    borderRadius: "14px",
                    overflow: "hidden",
                    background: "var(--rs-slate-100)",
                    border: "1px solid var(--rs-slate-200)",
                  }}
                >
                  <Photo src={n.src} alt={n.name} placeholder="Headshot" />
                </div>
                <div
                  style={{
                    flex: 1,
                    minWidth: "min(220px, 100%)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--rs-red)",
                      marginBottom: "8px",
                    }}
                  >
                    {n.categoryLabel}
                  </div>
                  <h2
                    id="leadership-bio-heading"
                    className="serif"
                    style={{
                      fontSize: "30px",
                      lineHeight: 1.1,
                      color: "var(--rs-ink)",
                      margin: "0 0 4px",
                    }}
                  >
                    {n.name}
                  </h2>
                  <p
                    style={{
                      fontSize: "13.5px",
                      fontWeight: 500,
                      color: "var(--rs-slate-700)",
                      margin: "0 0 14px",
                    }}
                  >
                    {n.title}
                  </p>
                  {n.licenses.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "5px",
                      }}
                    >
                      {n.licenses.map((e) => (
                        <span
                          key={e}
                          className="rs-mono"
                          style={{
                            fontSize: "10.5px",
                            fontWeight: 500,
                            color: "var(--rs-slate-700)",
                            background: "var(--rs-slate-100)",
                            padding: "3px 8px",
                            borderRadius: "5px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div
                style={{
                  paddingTop: "22px",
                  borderTop: "1px solid var(--rs-slate-200)",
                }}
              >
                <p
                  style={{
                    fontSize: "13.5px",
                    lineHeight: 1.72,
                    color: "var(--rs-slate-500)",
                    margin: 0,
                  }}
                >
                  {n.bio}
                </p>
              </div>
            </div>
            <div
              className="inset-m"
              style={{
                borderTop: "1px solid var(--rs-slate-200)",
                background: "var(--rs-paper)",
                padding: "16px 34px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <a
                href={n.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rs-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: "var(--rs-slate-700)",
                  textDecoration: "none",
                }}
              >
                {"View LinkedIn profile ↗"}
              </a>
              <button
                type="button"
                onClick={() => r(null)}
                className="pill pill-dark"
                style={{
                  height: "40px",
                  padding: "0 22px",
                  fontSize: "12.5px",
                  fontWeight: 500,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
