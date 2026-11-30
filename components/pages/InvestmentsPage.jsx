"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FILTER_GROUPS, matchesFilters } from "@/lib/offerings";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { OfferingCard } from "@/components/offerings/OfferingCard";
import { OfferingPreviewModal } from "@/components/offerings/OfferingPreviewModal";
export const INVESTOR_STEPS = [
  {
    num: "1",
    kicker: "Fast verification",
    title: "Accreditation and identity verification",
    body: "Complete streamlined KYC / AML and accredited investor verification under Reg D 506(c) and Reg S frameworks.",
  },
  {
    num: "2",
    kicker: "Access data room",
    title: "Institutional underwriting and financials",
    body: "Unlock full target IRRs, offering memorandums, cash on cash projections, and due diligence vaults for single assets and equity funds.",
  },
  {
    num: "3",
    kicker: "Digital subscription",
    title: "Execute subscription agreement",
    body: "Express interest and digitally sign subscription documents directly within the secure investor terminal.",
  },
  {
    num: "4",
    kicker: "Portfolio tracking",
    title: "Monitor holdings and distributions",
    body: "Track expressed interest, confirmed allocations, and programmatic quarterly distributions from one dashboard.",
  },
];
export const COMPLIANCE_BADGES = [
  {
    title: "SEC Registered RIA",
    body: "Advisory activity via RedSwan PC Inc.",
  },
  {
    title: "FINRA Member",
    body: "Securities activity via RedSwan Markets, LLC.",
  },
  {
    title: "Settlement Rails",
    body: "Qualified custodians integrated with Stellar and Hedera.",
  },
];
export function InvestmentsPage({ offerings, offeringPhotos }) {
  let router = useRouter(),
    [filters, setFilters] = useState({
      structure: "all",
      type: "all",
      status: "all",
      geo: "all",
      q: "",
    }),
    [previewSlot, setPreviewSlot] = useState(null),
    visibleOfferings = useMemo(() => offerings.filter((e) => matchesFilters(e, filters)), [filters, offerings]),
    previewOffering = offerings.find((e) => e.slot === previewSlot);
  return (
    <>
      <section data-hero
        style={{
          position: "relative",
          background: "#050814",
          color: "#fff",
          overflow: "hidden",
          minHeight: "420px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
          }}
        >
          <Photo src="/assets/investments-hero.png" alt="" placeholder="Investments hero" priority={true} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "linear-gradient(90deg,#050814 0%,rgba(5,8,20,.9) 46%,rgba(5,8,20,.4) 100%)",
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
              maxWidth: "640px",
            }}
          >
            <h1
              className="serif"
              style={{
                fontSize: "clamp(36px,4.6vw,54px)",
                lineHeight: 1.08,
                color: "#fff",
                margin: "0 0 20px",
              }}
            >
              Digital real estate equity.
            </h1>
            <p
              style={{
                fontSize: "16.5px",
                lineHeight: 1.65,
                color: "rgba(255,255,255,.82)",
                margin: "0 0 34px",
                maxWidth: "52ch",
              }}
            >
              Connecting accredited investors with institutional-grade tokenized CRE equity opportunities, from landmark
              single asset properties to structured portfolios.
            </p>
            <Button
              variant="light"
              onClick={() => router.push("/schedule-call")}
              style={{
                height: "48px",
                padding: "0 28px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Schedule a call to view terms
            </Button>
          </div>
        </div>
      </section>
      <section
        id="offerings"
        style={{
          background: "var(--rs-white)",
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
              marginBottom: "40px",
            }}
          >
            <div
              className="eyebrow"
              style={{
                marginBottom: "16px",
              }}
            >
              Offering Directory
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(28px,3.4vw,40px)",
                lineHeight: 1.08,
                color: "var(--rs-ink)",
                margin: "0 0 14px",
              }}
            >
              All digital real estate investment opportunities.
            </h2>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.65,
                color: "var(--rs-slate-500)",
                margin: 0,
              }}
            >
              Browse active, upcoming, and structured portfolio offerings.
            </p>
          </div>
          <div
            style={{
              overflowX: "auto",
              marginBottom: "24px",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                flexWrap: "nowrap",
                gap: "6px",
                padding: "5px",
                background: "var(--rs-paper)",
                border: "1px solid var(--rs-slate-200)",
                borderRadius: "999px",
              }}
            >
              {[
                {
                  id: "all",
                  label: "All Opportunities",
                },
                {
                  id: "single",
                  label: "Single Asset Equity",
                },
                {
                  id: "fund",
                  label: "Funds & Portfolios",
                },
              ].map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className={`seg${filters.structure === e.id ? " active" : ""}`}
                  onClick={() =>
                    setFilters((t) => ({
                      ...t,
                      structure: e.id,
                    }))
                  }
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",
              paddingBottom: "22px",
              marginBottom: "32px",
              borderBottom: "1px solid var(--rs-slate-200)",
            }}
          >
            <label
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                flex: "1 1 260px",
                maxWidth: "340px",
                minWidth: 0,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: "14px",
                  display: "inline-flex",
                  color: "var(--rs-slate-400)",
                  pointerEvents: "none",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </span>
              <input
                type="search"
                className="search-input"
                placeholder="Search assets, sponsors, or corridors..."
                value={filters.q}
                onChange={(e) =>
                  setFilters((t) => ({
                    ...t,
                    q: e.target.value,
                  }))
                }
                style={{
                  width: "100%",
                  height: "38px",
                  padding: "0 14px 0 36px",
                  borderRadius: "999px",
                }}
              />
            </label>
            {FILTER_GROUPS.map((e) => (
              <div
                key={e.key}
                className="row-wrap-m"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span
                  className="rs-mono"
                  style={{
                    fontSize: "9.5px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--rs-slate-400)",
                  }}
                >
                  {e.label}
                </span>
                {e.options.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`chip${filters[e.key] === t.id ? " active" : ""}`}
                    onClick={() =>
                      setFilters((n) => ({
                        ...n,
                        [e.key]: n[e.key] === t.id ? "all" : t.id,
                      }))
                    }
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
          {visibleOfferings.length === 0 ? (
            <div
              style={{
                padding: "48px 24px",
                textAlign: "center",
                border: "1px dashed var(--rs-slate-300)",
                borderRadius: "16px",
              }}
            >
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--rs-slate-500)",
                  margin: "0 0 14px",
                }}
              >
                {offerings.length === 0
                  ? "No published offerings are available yet."
                  : "No offerings match these filters."}
              </p>
              {offerings.length > 0 ? (
                <Button
                  variant="light"
                  onClick={() =>
                    setFilters({
                      structure: "all",
                      type: "all",
                      status: "all",
                      geo: "all",
                      q: "",
                    })
                  }
                  style={{
                    height: "38px",
                    padding: "0 20px",
                    fontSize: "12.5px",
                    fontWeight: 500,
                  }}
                >
                  Reset filters
                </Button>
              ) : null}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                gap: "24px",
              }}
            >
              {visibleOfferings.map((e) => (
                <OfferingCard key={e.slot} asset={e} onOpen={() => setPreviewSlot(e.slot)} />
              ))}
            </div>
          )}
          <p
            style={{
              fontSize: "12px",
              lineHeight: 1.6,
              color: "var(--rs-slate-400)",
              margin: "28px 0 0",
            }}
          >
            Figures are indicative and subject to confirmation in the offering documents. Data rooms are available to
            verified accredited investors following account creation and KYC.
          </p>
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
              maxWidth: "640px",
              marginBottom: "48px",
            }}
          >
            <div
              id="how-it-works"
              className="eyebrow"
              style={{
                marginBottom: "16px",
              }}
            >
              How It Works
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(28px,3.4vw,40px)",
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              Investment process.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "20px",
            }}
          >
            {INVESTOR_STEPS.map((e) => (
              <article
                key={e.num}
                className="strategy-card"
                style={{
                  background: "var(--rs-white)",
                  border: "1px solid var(--rs-slate-200)",
                  borderRadius: "16px",
                  padding: "26px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "16px",
                  }}
                >
                  <span
                    className="rs-mono"
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "var(--rs-red)",
                    }}
                  >
                    {e.num}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      height: "1px",
                      background: "var(--rs-slate-200)",
                    }}
                  />
                </div>
                <div
                  className="rs-mono"
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--rs-slate-400)",
                    marginBottom: "8px",
                  }}
                >
                  {e.kicker}
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "20px",
                    lineHeight: 1.2,
                    margin: "0 0 10px",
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
        </div>
      </section>
      <section
        style={{
          background: "var(--rs-ink)",
          color: "#fff",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "44px 48px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "32px",
          }}
        >
          {COMPLIANCE_BADGES.map((e) => (
            <div
              key={e.title}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  background: "var(--rs-red)",
                  marginTop: "6px",
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: "4px",
                  }}
                >
                  {e.title}
                </div>
                <div
                  style={{
                    fontSize: "12.5px",
                    lineHeight: 1.55,
                    color: "rgba(255,255,255,.6)",
                  }}
                >
                  {e.body}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
