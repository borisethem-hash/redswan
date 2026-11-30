"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const BENEFITS = [
  {
    num: "1",
    title: "Capital efficiency",
    body: "Compliant digital onboarding replaces manual wires and paper subscription packets, shortening the path from investor interest to fully settled capital.",
    metrics: [
      {
        k: "Settlement mechanism",
        v: "Programmatic investor pass",
      },
      {
        k: "Onboarding path",
        v: "Direct digital execution",
      },
    ],
  },
  {
    num: "2",
    title: "Overhead reduction",
    body: "Automated cap tables and programmatic distributions eliminate manual back office reconciliation through transfer agent syncing.",
    metrics: [
      {
        k: "Cap table sync",
        v: "Automated transfer agent",
      },
      {
        k: "Distributions",
        v: "Programmatic disbursement",
      },
    ],
  },
  {
    num: "3",
    title: "Liquidity and transferability",
    body: "Tokenization provides a compliant pathway for investor position transfers. Secondary transactions are brokered and approved through RedSwan, enforcing investor eligibility and transfer restrictions. The structure is designed to leave the SPV and senior debt in place.",
    metrics: [
      {
        k: "Secondary execution",
        v: "Brokered and issuer approved",
      },
      {
        k: "Fund covenants",
        v: "Designed to leave SPV in place",
      },
    ],
  },
  {
    num: "4",
    title: "Compliance",
    body: "Reg D 506(c) and Reg S eligibility, holding periods, and transfer restrictions are enforced at the security level rather than by manual review.",
    metrics: [
      {
        k: "Transfer lockups",
        v: "Protocol enforced",
      },
      {
        k: "Investor qualification",
        v: "Whitelisted identity",
      },
    ],
  },
];

export const ADVANTAGES = [
  {
    tag: "Distribution",
    k: "Global capital reach",
    v: "Reg D 506(c) and Reg S distribution to accredited and eligible non U.S. investors across 13,000+ registered accounts.",
  },
  {
    tag: "Governance",
    k: "You keep GP control",
    v: "RedSwan is the regulated issuer, distributor, and servicer. Operational control and the asset management relationship stay with the sponsor.",
  },
  {
    tag: "Debt compatibility",
    k: "Senior lender stays in place",
    v: "Tokenization sits at the equity layer and is designed to leave senior debt in place. Lender consent requirements are reviewed deal by deal.",
  },
  {
    tag: "Servicing",
    k: "Automated cap table servicing",
    v: "Holder records, transfers, and quarterly distributions are serviced programmatically by the transfer agent.",
  },
];

export function WhyTokenizationPage() {
  let [e, t] = useState(0),
    n = BENEFITS[e];
  return (
    <>
      <PageHero
        variant="light-fade"
        imageSrc="/assets/why-tokenization-hero.png"
        eyebrow="The Digital Capital Thesis"
        title="Modernizing commercial real estate."
        lede={
          <>
            <p
              style={{
                fontSize: "15.5px",
                lineHeight: 1.7,
                color: "var(--rs-slate-500)",
                margin: "0 0 16px",
              }}
            >
              Tokenization upgrades legacy paper equity into SEC and FINRA compliant digital share units. The underlying
              asset does not change. What changes is the distribution and servicing layer wrapped around it.
            </p>
            <p
              style={{
                fontSize: "15.5px",
                lineHeight: 1.7,
                color: "var(--rs-slate-500)",
                margin: 0,
              }}
            >
              These are regulated rails, not a reinvention of real estate. Ownership is held through an SPV or LLC
              structure with enforceable beneficial equity rights, and the senior lender stays in place.
            </p>
          </>
        }
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "24px",
            alignItems: "start",
            paddingBottom: "88px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {BENEFITS.map((n, r) => (
              <button
                key={n.num}
                type="button"
                className={`thesis-btn${e === r ? " active" : ""}`}
                onClick={() => t(r)}
                onMouseEnter={() => t(r)}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    className="thesis-num"
                    style={{
                      fontSize: "11.5px",
                      fontWeight: 600,
                    }}
                  >
                    {n.num}
                  </span>
                  <span
                    className="serif thesis-title"
                    style={{
                      fontSize: "21px",
                      lineHeight: 1.2,
                    }}
                  >
                    {n.title}
                  </span>
                </span>
                <span
                  style={{
                    display: "block",
                    paddingLeft: "29px",
                    fontSize: "12.5px",
                    lineHeight: 1.55,
                    color: "var(--rs-slate-500)",
                  }}
                >
                  {n.body}
                </span>
              </button>
            ))}
          </div>
          <div
            className="card-pad-m"
            style={{
              position: "relative",
              border: "1px solid var(--rs-slate-200)",
              borderRadius: "20px",
              background: "var(--rs-white)",
              boxShadow: "var(--shadow-sm)",
              padding: "34px 34px 26px",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "var(--rs-red)",
              }}
            />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                paddingBottom: "18px",
                marginBottom: "24px",
                borderBottom: "1px solid var(--rs-slate-200)",
              }}
            >
              <span
                style={{
                  fontSize: "10.5px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--rs-red)",
                }}
              >
                {"Protocol architecture · "}
                {n.num}
              </span>
              <span
                style={{
                  fontSize: "10.5px",
                  letterSpacing: "0.08em",
                  color: "var(--rs-slate-400)",
                }}
              >
                Active protocol view
              </span>
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(26px,2.8vw,34px)",
                lineHeight: 1.12,
                margin: "0 0 12px",
              }}
            >
              {n.title}
            </h2>
            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.68,
                color: "var(--rs-slate-500)",
                margin: "0 0 26px",
                maxWidth: "56ch",
              }}
            >
              {n.body}
            </p>
            <div
              className="stack-560"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "14px",
              }}
            >
              {n.metrics.map((e) => (
                <div
                  key={e.k}
                  style={{
                    border: "1px solid var(--rs-slate-200)",
                    borderRadius: "14px",
                    padding: "16px 18px",
                    background: "var(--rs-paper)",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      fontSize: "9.5px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--rs-slate-400)",
                      marginBottom: "6px",
                    }}
                  >
                    {e.k}
                  </span>
                  <span
                    style={{
                      display: "block",
                      fontSize: "13.5px",
                      fontWeight: 500,
                      lineHeight: 1.4,
                    }}
                  >
                    {e.v}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                marginTop: "30px",
                paddingTop: "16px",
                borderTop: "1px solid var(--rs-slate-200)",
                fontSize: "10.5px",
                letterSpacing: "0.06em",
                color: "var(--rs-slate-400)",
              }}
            >
              <span>SEC and FINRA compliant framework</span>
              <span
                style={{
                  color: "var(--rs-red)",
                  fontWeight: 600,
                }}
              >
                RedSwan infrastructure
              </span>
            </div>
          </div>
        </div>
      </PageHero>
      <section
        id="for-sponsors"
        style={{
          background: "var(--rs-paper)",
          borderTop: "1px solid var(--rs-slate-200)",
          scrollMarginTop: "150px",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "88px 48px",
          }}
        >
          <div
            style={{
              position: "relative",
              border: "1px solid var(--rs-slate-200)",
              borderRadius: "28px",
              overflow: "hidden",
              background: "var(--rs-white)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <img
              src="/assets/sponsor-ruby-frame.png"
              alt=""
              aria-hidden={true}
              loading="lazy"
              decoding="async"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.16,
                mixBlendMode: "luminosity",
                display: "block",
                pointerEvents: "none",
              }}
            />
            <div
              className="card-pad-m"
              style={{
                position: "relative",
                padding: "48px",
              }}
            >
              <div
                style={{
                  maxWidth: "58ch",
                  marginBottom: "36px",
                }}
              >
                <div
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--rs-red)",
                    marginBottom: "14px",
                  }}
                >
                  For Real Estate Sponsors
                </div>
                <h2
                  className="serif"
                  style={{
                    fontSize: "clamp(26px,3vw,38px)",
                    lineHeight: 1.1,
                    margin: "0 0 14px",
                  }}
                >
                  Access capital channels built on regulated digital issuance.
                </h2>
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.7,
                    color: "var(--rs-slate-500)",
                    margin: 0,
                  }}
                >
                  Your brand and track record lead the raise. RedSwan supplies the regulated rails underneath it.
                </p>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                  gap: "18px",
                  marginBottom: "36px",
                }}
              >
                {ADVANTAGES.map((e) => (
                  <article
                    key={e.k}
                    style={{
                      border: "1px solid var(--rs-slate-200)",
                      borderRadius: "16px",
                      background: "var(--rs-paper)",
                      padding: "24px 22px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--rs-red)",
                        marginBottom: "10px",
                      }}
                    >
                      {e.tag}
                    </div>
                    <h3
                      className="serif"
                      style={{
                        fontSize: "20px",
                        lineHeight: 1.18,
                        margin: "0 0 8px",
                      }}
                    >
                      {e.k}
                    </h3>
                    <p
                      style={{
                        fontSize: "12.5px",
                        lineHeight: 1.6,
                        color: "var(--rs-slate-500)",
                        margin: 0,
                      }}
                    >
                      {e.v}
                    </p>
                  </article>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "14px",
                  paddingTop: "26px",
                  borderTop: "1px solid var(--rs-slate-200)",
                }}
              >
                <Button
                  variant="red"
                  href="/submit-property"
                  style={{
                    height: "46px",
                    padding: "0 24px",
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  Submit a property
                </Button>
                <Button
                  variant="light"
                  href="/about/value-proposition"
                  style={{
                    height: "46px",
                    padding: "0 24px",
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  Compare both sides
                </Button>
                <span
                  className="rs-mono"
                  style={{
                    marginLeft: "auto",
                    fontSize: "10.5px",
                    letterSpacing: "0.08em",
                    color: "var(--rs-slate-400)",
                  }}
                >
                  Evaluation and underwriting intake
                </span>
              </div>
              <p
                style={{
                  fontSize: "12px",
                  lineHeight: 1.6,
                  color: "var(--rs-slate-400)",
                  margin: "26px 0 0",
                  maxWidth: "88ch",
                }}
              >
                Secondary transfers occur only through qualified alternative trading systems and remain subject to
                applicable holding periods and eligibility requirements. RedSwan does not represent that any security is
                continuously tradable.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
