"use client";

import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const AUDIENCES = [
  {
    tag: "For investors",
    tone: "var(--rs-red)",
    title: "Institutional access, without institutional minimums.",
    lede: "Direct access to core and core plus commercial real estate structures with digital efficiency and clear regulatory oversight.",
    points: [
      {
        k: "Data room grade underwriting",
        note: "Full institutional diligence packets and asset financials.",
        v: "Full diligence",
      },
      {
        k: "KYC / Accreditation verification",
        note: "Identity and accredited investor status verified before any capital commitment.",
        v: "Reg D 506(c)",
      },
      {
        k: "Compliant secondary transfer rails",
        note: "Brokered transfers subject to holding periods and issuer approvals.",
        v: "Brokered transfer",
      },
      {
        k: "Eligibility",
        v: "Reg D 506(c) / Reg S",
      },
    ],
    cta: "Browse offerings",
    href: "/investments",
    ctaClass: "pill-dark",
  },
  {
    tag: "For real estate sponsors",
    tone: "var(--rs-slate-500)",
    title: "Global capital reach, and you keep control.",
    lede: "Tokenization upgrades paper equity into digital state. Your brand leads the raise, and the structure is designed to leave senior debt in place.",
    points: [
      {
        k: "Global accredited distribution",
        note: "Access to registered accounts across Reg D and Reg S markets.",
        v: "Reg D / Reg S",
      },
      {
        k: "Streamlined cap table administration",
        note: "Holder records and transfers managed via registered transfer agent partners.",
        v: "Partner serviced",
      },
      {
        k: "Sponsor retains operational control",
      },
      {
        k: "Structures supported",
        v: "Equity / mezz recap",
      },
    ],
    cta: "Submit a property",
    href: "/submit-property",
    ctaClass: "pill-red",
  },
];

export function ValuePropositionPage() {
  return (
    <>
      <PageHero
        variant="card-texture"
        imageSrc="/assets/why-tokenization-hero.png"
        title="One rail. Two sides of the table."
        lede={
          <p
            style={{
              fontSize: "15.5px",
              lineHeight: 1.7,
              color: "var(--rs-slate-700)",
              margin: 0,
            }}
          >
            Investors reach institutional commercial real estate at workable minimums. Sponsors scale distribution
            without altering deal governance or debt structures.
          </p>
        }
      />
      <section
        style={{
          background: "var(--rs-paper)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "0 48px 96px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "24px",
            }}
          >
            {AUDIENCES.map((e) => (
              <article
                key={e.tag}
                className="about-card"
                style={{
                  padding: "32px 30px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  className="rs-mono"
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: e.tone,
                    marginBottom: "14px",
                  }}
                >
                  {e.tag}
                </div>
                <h2
                  className="serif"
                  style={{
                    fontSize: "26px",
                    lineHeight: 1.15,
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
                    margin: "0 0 24px",
                  }}
                >
                  {e.lede}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    marginBottom: "28px",
                    flex: 1,
                  }}
                >
                  {e.points.map((e) => (
                    <div
                      key={e.k}
                      style={{
                        paddingBottom: "14px",
                        borderBottom: "1px solid var(--rs-slate-100)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "12px",
                          marginBottom: e.note ? "4px" : 0,
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: 500,
                          }}
                        >
                          {e.k}
                        </span>
                        {e.v && (
                          <span
                            className="rs-mono"
                            style={{
                              fontSize: "11px",
                              padding: "4px 10px",
                              borderRadius: "999px",
                              background: "var(--rs-slate-100)",
                              color: "var(--rs-slate-700)",
                            }}
                          >
                            {e.v}
                          </span>
                        )}
                      </div>
                      {e.note && (
                        <p
                          style={{
                            fontSize: "12px",
                            lineHeight: 1.5,
                            color: "var(--rs-slate-400)",
                            margin: 0,
                          }}
                        >
                          {e.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  variant={e.ctaClass === "pill-red" ? "red" : "dark"}
                  href={e.href}
                  style={{
                    height: "46px",
                    padding: "0 24px",
                    fontSize: "13px",
                    fontWeight: 500,
                    alignSelf: "flex-start",
                  }}
                >
                  {e.cta}
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
