"use client";

import { useEffect, useState } from "react";
import { MAX_PREVIEW_PHOTOS } from "@/lib/offerings";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

export const OFFERING_HIGHLIGHTS = {
  "prop-seahorse": [
    {
      k: "Coastal access",
      v: "Direct oceanfront beside San Clemente Pier",
    },
    {
      k: "Demand driver",
      v: "Year round Southern California leisure travel",
    },
    {
      k: "Transit",
      v: "Metrolink and Amtrak Pacific Surfliner within walking distance",
    },
  ],
  "prop-capri": [
    {
      k: "Village core",
      v: "Southampton hospitality and curated dining corridor",
    },
    {
      k: "Demand driver",
      v: "Supply constrained Hamptons seasonal market",
    },
    {
      k: "Access",
      v: "County Road 39A arterial with beach and rail proximity",
    },
  ],
  "prop-maidstone": [
    {
      k: "Village core",
      v: "Main Street frontage in East Hampton village",
    },
    {
      k: "Demand driver",
      v: "Landmark asset in a supply constrained luxury market",
    },
    {
      k: "Access",
      v: "East Hampton rail station and regional airport nearby",
    },
  ],
  "prop-maidstone-nola": [
    {
      k: "Neighborhood",
      v: "Mid-City New Orleans, minutes from the French Quarter",
    },
    {
      k: "Demand driver",
      v: "Festival, convention, and culinary tourism calendar",
    },
    {
      k: "Amenity",
      v: "Heated saltwater pool, cabanas, and on site dining",
    },
  ],
  "prop-carmen": [
    {
      k: "Coastal access",
      v: "Beachfront steps from Quinta Avenida",
    },
    {
      k: "Demand driver",
      v: "Riviera Maya international leisure corridor",
    },
    {
      k: "Access",
      v: "Cancún International Airport and Cozumel ferry terminal",
    },
  ],
};

export const LOCKED_DEAL_ITEMS = [
  "Target IRR and cash on cash",
  "Offering memorandum",
  "Financial models and pro forma",
  "Capital structure and fees",
];

export function OfferingPreviewModal({ offering, photos, onClose, onUnlock, unlockLabel = "Unlock deal terms" }) {
  let { slot, src, photoSrcs } = offering,
    [u, d] = useState(null),
    f =
      photos && photos.length > 0
        ? photos.slice(0, MAX_PREVIEW_PHOTOS)
        : photoSrcs.filter((e) => e && e !== src).slice(0, MAX_PREVIEW_PHOTOS),
    p = u?.slot === slot ? u.src : null,
    m = (e) =>
      d(
        e
          ? {
              slot,
              src: e,
            }
          : null,
      ),
    h = OFFERING_HIGHLIGHTS[slot] ?? [];
  useEffect(() => {
    let e = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", e);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", e);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-preview-title"
      className="overlay-m"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(15,23,42,.42)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}
      onClick={onClose}
    >
      <div
        className="pv-rise"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "960px",
          maxHeight: "88vh",
          background: "var(--rs-white)",
          border: "1px solid var(--rs-slate-200)",
          borderRadius: "20px",
          boxShadow: "0 24px 64px rgba(15,23,42,.18)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            zIndex: 5,
            width: "32px",
            height: "32px",
            borderRadius: "999px",
            background: "rgba(255,255,255,.92)",
            border: "1px solid var(--rs-slate-200)",
            color: "var(--rs-slate-500)",
            fontSize: "16px",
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
          className="pv-scroll"
          style={{
            overflowY: "auto",
          }}
        >
          <div
            style={{
              position: "relative",
              aspectRatio: "2/1",
              maxHeight: "46vh",
              width: "100%",
              background: "var(--rs-slate-100)",
            }}
          >
            <Photo src={p ?? src} alt={offering.title} placeholder="Property hero" priority={true} />
            <div
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                pointerEvents: "none",
              }}
            >
              <span
                className="rs-mono"
                style={{
                  background: "rgba(255,255,255,.95)",
                  padding: "6px 11px",
                  borderRadius: "6px",
                  fontSize: "10.5px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "var(--rs-ink)",
                  border: "1px solid var(--rs-slate-200)",
                }}
              >
                {offering.assetClass}
              </span>
              <span
                className="rs-mono"
                style={{
                  background: offering.structure === "fund" ? "var(--rs-red)" : "rgba(15,23,42,.9)",
                  padding: "6px 11px",
                  borderRadius: "6px",
                  fontSize: "10.5px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "#fff",
                }}
              >
                {offering.structure === "fund" ? "Tokenized Fund" : "Single Asset Equity"}
              </span>
            </div>
          </div>
          {f.length > 0 && (
            <div
              className="inset-m"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${MAX_PREVIEW_PHOTOS}, minmax(0, 1fr))`,
                gap: "10px",
                padding: "14px 32px 0",
              }}
            >
              {f.map((t, n) => {
                let r = p === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => m(r ? null : t)}
                    aria-label={`Photo ${n + 1}`}
                    aria-pressed={r}
                    className="pv-thumb"
                    style={{
                      aspectRatio: "16/10",
                      borderRadius: "10px",
                      overflow: "hidden",
                      padding: 0,
                      cursor: "pointer",
                      background: "var(--rs-slate-100)",
                      border: r ? "2px solid var(--rs-ink)" : "1px solid var(--rs-slate-200)",
                      opacity: p === null || r ? 1 : 0.72,
                    }}
                  >
                    <Photo src={t} alt={`${offering.title} photo ${n + 1}`} placeholder="Photo" />
                  </button>
                );
              })}
            </div>
          )}
          <div
            className="inset-m"
            style={{
              padding: "28px 32px 32px",
            }}
          >
            <div
              className="rs-mono"
              style={{
                fontSize: "10.5px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--rs-slate-500)",
                marginBottom: "8px",
              }}
            >
              {offering.location}
            </div>
            <h2
              id="property-preview-title"
              className="serif"
              style={{
                fontSize: "clamp(26px,3vw,36px)",
                lineHeight: 1.1,
                color: "var(--rs-ink)",
                margin: "0 0 16px",
              }}
            >
              {offering.title}
            </h2>
            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.68,
                color: "var(--rs-slate-500)",
                margin: "0 0 28px",
              }}
            >
              {offering.description}
            </p>
            {h.length > 0 && (
              <>
                <div
                  className="eyebrow"
                  style={{
                    marginBottom: "16px",
                  }}
                >
                  Location Highlights
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                    gap: "14px",
                    marginBottom: "28px",
                  }}
                >
                  {h.map((e) => (
                    <div
                      key={e.k}
                      style={{
                        border: "1px solid var(--rs-slate-200)",
                        borderRadius: "12px",
                        padding: "16px 18px",
                        background: "var(--rs-paper)",
                      }}
                    >
                      <div
                        className="rs-mono"
                        style={{
                          fontSize: "9.5px",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          color: "var(--rs-slate-400)",
                          marginBottom: "6px",
                        }}
                      >
                        {e.k}
                      </div>
                      <div
                        style={{
                          fontSize: "13px",
                          lineHeight: 1.5,
                          color: "var(--rs-ink)",
                        }}
                      >
                        {e.v}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div
              style={{
                border: "1px dashed var(--rs-slate-300)",
                borderRadius: "12px",
                padding: "20px 22px",
                background: "var(--rs-white)",
              }}
            >
              <div
                className="eyebrow"
                style={{
                  marginBottom: "14px",
                }}
              >
                Reserved For Verified Investors
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                  gap: "10px",
                }}
              >
                {LOCKED_DEAL_ITEMS.map((e) => (
                  <div
                    key={e}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "9px",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--rs-slate-400)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                    <span
                      style={{
                        fontSize: "12.5px",
                        color: "var(--rs-slate-500)",
                      }}
                    >
                      {e}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div
          className="inset-m"
          style={{
            borderTop: "1px solid var(--rs-slate-200)",
            background: "var(--rs-paper)",
            padding: "18px 32px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              lineHeight: 1.5,
              color: "var(--rs-slate-500)",
              margin: 0,
              flex: "1 1 260px",
            }}
          >
            Access full financial models, target yields, and offering terms.
          </p>
          <Button
            variant="dark"
            onClick={onUnlock}
            style={{
              height: "46px",
              padding: "0 26px",
              fontSize: "13.5px",
              fontWeight: 500,
            }}
          >
            {unlockLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
