"use client";

import { useEffect, useState } from "react";
import { useTurnstile } from "@/components/forms/Turnstile";
import { ApiError, submitIntake } from "@/lib/intake";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

export const LAYER_FILTERS = [
  {
    id: "all",
    label: "All Layers",
  },
  {
    id: "l1",
    label: "Layer 1 Blockchains",
  },
  {
    id: "custody",
    label: "Custody & Wallet",
  },
  {
    id: "underwriting",
    label: "Underwriting & Diligence",
  },
];

export const PARTNERS = [
  {
    id: "hedera",
    name: "Hedera",
    cat: "l1",
    categoryLabel: "Layer 1 Blockchain",
    filled: true,
    logo: {
      src: "/assets/logos/hedera.webp",
    },
    body: "Enterprise grade distributed ledger providing deterministic finality and auditable transaction records for issued securities.",
  },
  {
    id: "stellar",
    name: "Stellar",
    cat: "l1",
    categoryLabel: "Layer 1 Blockchain",
    filled: true,
    logo: {
      src: "/assets/logos/stellar.webp",
      invert: true,
    },
    body: "Permissioned issuance and settlement network with asset level transfer restrictions for compliant secondary movement.",
  },
  {
    id: "coinbase",
    name: "Coinbase",
    cat: "custody",
    categoryLabel: "Custody & Wallet",
    filled: true,
    logo: {
      src: "/assets/logos/coinbase-wordmark.png",
    },
    body: "Institutional custody and funding connectivity supporting investor onboarding, wallet infrastructure, and settlement proceeds.",
  },
  {
    id: "bitgo",
    name: "BitGo",
    cat: "custody",
    categoryLabel: "Custody & Wallet",
    filled: true,
    logo: {
      src: "/assets/logos/bitgo.svg",
    },
    body: "Qualified custodian holding issued digital securities in regulated cold storage with segregated client accounts.",
  },
  {
    id: "colliers",
    name: "Colliers",
    cat: "underwriting",
    categoryLabel: "Underwriting & Diligence",
    filled: true,
    logo: {
      src: "/assets/logos/colliers-flat.png",
    },
    body: "Global commercial real estate advisory relationship supporting sponsor sourcing, valuation references, and market diligence.",
  },
];

export const PARTNER_CATEGORIES = [
  {
    id: "tech",
    label: "Technology / Protocol",
  },
  {
    id: "custody",
    label: "Custodian / Trust",
  },
  {
    id: "bd",
    label: "Broker-Dealer / ATS",
  },
  {
    id: "legal",
    label: "Legal / Advisory",
  },
  {
    id: "data",
    label: "Data & Analytics",
  },
];

export const ECOSYSTEM_SECTIONS = [
  {
    anchor: "partners",
    bg: "var(--rs-white)",
    eyebrow: "Settlement & Custody",
    title: "Custody and settlement rails.",
    lede: "Qualified custodians and permissioned networks that hold assets and move value under regulatory supervision.",
    partners: [
      {
        name: "BitGo",
        body: "Qualified custodian for digital securities issued on the platform, holding assets in regulated cold storage with segregated client accounts.",
      },
      {
        name: "Stellar",
        body: "Permissioned issuance and settlement network with transfer restrictions enforced at the asset level for compliant secondary movement.",
      },
      {
        name: "Hedera",
        body: "Enterprise grade distributed ledger providing deterministic finality and auditable transaction records for issued securities.",
      },
      {
        name: "Coinbase",
        body: "Institutional custody and funding connectivity supporting investor onboarding and settlement of subscription proceeds.",
      },
    ],
  },
];

export function EcosystemPage() {
  let [e, t] = useState("all"),
    [n, r] = useState(false),
    [i, a] = useState(false),
    [o, s] = useState("tech"),
    [c, l] = useState(""),
    [u, d] = useState({}),
    [f, p] = useState(false),
    [m, h] = useState(""),
    g = useTurnstile();
  useEffect(() => {
    let e = (e) => {
      if (e.key === "Escape") r(false);
    };
    document.addEventListener("keydown", e);
    return () => document.removeEventListener("keydown", e);
  }, []);
  let _ = PARTNERS.filter((t) => e === "all" || t.cat === e),
    v = !!(u.first && u.last && u.email?.includes("@") && u.entity && c.trim().length > 9),
    y = async () => {
      if (!v || f) return;
      let e = g.requireToken();
      if (e) {
        h(e);
        return;
      }
      p(true);
      h("");
      try {
        await submitIntake(
          "partner_application",
          {
            first: u.first,
            last: u.last,
            email: u.email,
            entity: u.entity,
            title: u.title || "",
            site: u.site || "",
            role: o,
            scope: c.trim(),
          },
          {
            captchaToken: g.token,
          },
        );
        a(true);
      } catch (e) {
        g.reset();
        h(e instanceof ApiError ? e.message : "Unable to submit inquiry.");
      } finally {
        p(false);
      }
    };
  return (
    <>
      <section data-hero
        style={{
          position: "relative",
          background: "#050814",
          color: "#fff",
          overflow: "hidden",
          minHeight: "400px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
          }}
        >
          <Photo src="/assets/ecosystem-hero.png" alt="" placeholder="Ecosystem hero" priority={true} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "linear-gradient(to top,#020617 0%,rgba(15,23,42,.5) 55%,rgba(15,23,42,.1) 100%)",
          }}
        />
        <div
          className="content-wrap"
          style={{
            position: "relative",
            padding: "112px 48px",
          }}
        >
          <div
            style={{
              maxWidth: "680px",
            }}
          >
            <h1
              className="serif"
              style={{
                fontSize: "clamp(34px,4.4vw,52px)",
                lineHeight: 1.08,
                color: "#fff",
                margin: "0 0 20px",
              }}
            >
              The infrastructure behind regulated digital real estate.
            </h1>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.68,
                color: "rgba(255,255,255,.82)",
                margin: "0 0 32px",
                maxWidth: "52ch",
              }}
            >
              Institutional blockchain networks, qualified custodians, and advisory partners powering compliant issuance
              and capital execution.
            </p>
            <Button
              variant="ghost"
              onClick={() => {
                r(true);
                a(false);
              }}
              style={{
                height: "50px",
                padding: "0 28px",
                fontSize: "14px",
                fontWeight: 500,
                background: "rgba(255,255,255,.1)",
                backdropFilter: "blur(8px)",
              }}
            >
              Apply for partnership
            </Button>
          </div>
        </div>
      </section>
      <section
        id="partners"
        style={{
          background: "var(--rs-paper)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "56px 48px 88px",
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
              {LAYER_FILTERS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`chip${e === n.id ? " active" : ""}`}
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
              }}
            >
              {"Showing "}
              {_.length}
              {" active "}
              {_.length === 1 ? "partner" : "partners"}
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "20px",
            }}
          >
            {_.map((e) => (
              <article
                key={e.id}
                className="about-card"
                style={{
                  padding: "26px 24px",
                }}
              >
                <img
                  src={e.logo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{
                    display: "block",
                    height: "36px",
                    width: "auto",
                    maxWidth: "140px",
                    objectFit: "contain",
                    marginBottom: "18px",
                    filter: e.logo.invert ? "invert(1)" : undefined,
                  }}
                />
                <div
                  className="rs-mono"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--rs-red)",
                    marginBottom: "10px",
                  }}
                >
                  {e.categoryLabel}
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "22px",
                    margin: "0 0 10px",
                  }}
                >
                  {e.name}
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
        </div>
      </section>
      {ECOSYSTEM_SECTIONS.map((e) => (
        <section
          key={e.anchor}
          style={{
            background: e.bg,
            borderTop: "1px solid var(--rs-slate-200)",
          }}
        >
          <div
            className="content-wrap"
            style={{
              padding: "72px 48px",
            }}
          >
            <div
              className="eyebrow"
              style={{
                marginBottom: "16px",
              }}
            >
              {e.eyebrow}
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(26px,3vw,36px)",
                margin: "0 0 12px",
              }}
            >
              {e.title}
            </h2>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.65,
                color: "var(--rs-slate-500)",
                maxWidth: "58ch",
                margin: "0 0 32px",
              }}
            >
              {e.lede}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                gap: "16px",
              }}
            >
              {e.partners.map((e) => (
                <div
                  key={e.name}
                  className="about-card"
                  style={{
                    padding: "20px 22px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: 600,
                      margin: "0 0 8px",
                    }}
                  >
                    {e.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: "var(--rs-slate-500)",
                      margin: 0,
                    }}
                  >
                    {e.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      {n && (
        <div
          role="dialog"
          aria-modal="true"
          className="overlay-m"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(226,232,240,.72)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            overflowY: "auto",
          }}
          onClick={() => r(false)}
        >
          <div
            className="pv-scroll"
            style={{
              width: "100%",
              maxWidth: "640px",
              maxHeight: "calc(100dvh - 48px)",
              background: "#fff",
              borderRadius: "20px",
              border: "1px solid var(--rs-slate-200)",
              overflowX: "hidden",
              overflowY: "auto",
              overscrollBehavior: "contain",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {i ? (
              <div
                className="inset-m"
                style={{
                  padding: "48px 40px",
                  textAlign: "center",
                }}
              >
                <h2
                  className="serif"
                  style={{
                    fontSize: "26px",
                    margin: "0 0 12px",
                  }}
                >
                  Inquiry received.
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--rs-slate-500)",
                    margin: "0 0 24px",
                  }}
                >
                  Our partnerships team will review your submission and respond if there is a fit.
                </p>
                <Button
                  variant="dark"
                  onClick={() => r(false)}
                  style={{
                    height: "44px",
                    padding: "0 24px",
                  }}
                >
                  Close
                </Button>
              </div>
            ) : (
              <>
                <div
                  className="inset-m"
                  style={{
                    padding: "32px 40px 24px",
                  }}
                >
                  <h2
                    className="serif"
                    style={{
                      fontSize: "26px",
                      margin: "0 0 8px",
                    }}
                  >
                    Partner intake
                  </h2>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--rs-slate-500)",
                      margin: "0 0 24px",
                    }}
                  >
                    Tell us about your firm and proposed integration scope.
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "20px",
                    }}
                  >
                    {PARTNER_CATEGORIES.map((e) => (
                      <button
                        key={e.id}
                        type="button"
                        className={`chip${o === e.id ? " active" : ""}`}
                        onClick={() => s(e.id)}
                      >
                        {e.label}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
                      gap: "14px",
                      marginBottom: "16px",
                    }}
                  >
                    {[
                      {
                        id: "first",
                        placeholder: "First name",
                      },
                      {
                        id: "last",
                        placeholder: "Last name",
                      },
                      {
                        id: "email",
                        placeholder: "Work email",
                        type: "email",
                        note: "Corporate email required",
                      },
                      {
                        id: "entity",
                        placeholder: "Entity or firm name",
                      },
                      {
                        id: "title",
                        placeholder: "Role or title",
                      },
                      {
                        id: "site",
                        placeholder: "Company website",
                        type: "url",
                      },
                    ].map((e) => (
                      <div key={e.id}>
                        <label className="lab" htmlFor={`pi-${e.id}`}>
                          {e.placeholder}
                        </label>
                        <input
                          id={`pi-${e.id}`}
                          type={e.type ?? "text"}
                          className="fld"
                          placeholder={e.placeholder}
                          value={u[e.id] ?? ""}
                          onChange={(t) =>
                            d((n) => ({
                              ...n,
                              [e.id]: t.target.value,
                            }))
                          }
                        />
                        {"note" in e && e.note ? (
                          <p
                            style={{
                              fontSize: "11px",
                              color: "var(--rs-slate-400)",
                              margin: "6px 0 0",
                            }}
                          >
                            {e.note}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                  <label className="lab" htmlFor="pi-scope">
                    Proposed integration scope
                  </label>
                  <textarea
                    id="pi-scope"
                    className="fld"
                    rows={4}
                    placeholder="Briefly detail your core services, target synergy, or integration requirements..."
                    value={c}
                    onChange={(e) => l(e.target.value)}
                  />
                  <div
                    style={{
                      marginTop: "16px",
                    }}
                  >
                    {g.field}
                  </div>
                  {m && (
                    <p
                      style={{
                        fontSize: "13px",
                        color: "var(--rs-red)",
                        margin: "12px 0 0",
                      }}
                      role="alert"
                    >
                      {m}
                    </p>
                  )}
                </div>
                <div
                  className="inset-m"
                  style={{
                    borderTop: "1px solid var(--rs-slate-200)",
                    background: "var(--rs-paper)",
                    padding: "18px 40px",
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    variant="dark"
                    disabled={!v || f || !g.ready}
                    onClick={() => void y()}
                    style={{
                      height: "46px",
                      padding: "0 26px",
                      opacity: v && !f && g.ready ? 1 : 0.45,
                      cursor: v && !f && g.ready ? "pointer" : "not-allowed",
                    }}
                  >
                    {f ? "Submitting…" : "Submit inquiry →"}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
