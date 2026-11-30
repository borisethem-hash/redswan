"use client";

import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

export const FIRM_STATS = [
  {
    v: "2018",
    size: "34px",
    k: "Founded in Houston, TX",
  },
  {
    v: "RWA.xyz",
    size: "34px",
    k: "Verified league table data and asset performance",
  },
];

export const REGISTRATIONS = [
  {
    title: "Registered Investment Adviser",
    entity: "Red Swan Private Client (RedSwan PC, Inc.)",
    body: "Supervisory framework and advisory activity conducted under SEC registered investment adviser regulations.",
  },
  {
    title: "Broker-Dealer & Placement Agent",
    entity: "RedSwan Markets, LLC",
    body: "Primary placement, distribution, and secondary settlement conducted through a FINRA and SIPC member firm.",
  },
];

export const VERIFY_LINKS = [
  {
    name: "FINRA BrokerCheck",
    note: "RedSwan Markets, LLC • CRD #322259 • SEC #8-71020",
    href: "https://brokercheck.finra.org/firm/summary/322259",
  },
  {
    name: "SEC IAPD",
    note: "Red Swan Private Client • CRD #307278 • SEC #801-118188",
    href: "https://adviserinfo.sec.gov/firm/summary/307278",
  },
];

export function AboutPage() {
  return (
    <section
      style={{
        position: "relative",
        background: "var(--rs-white)",
        overflow: "hidden",
      }}
    >
      <div
        data-hero
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "660px",
          overflow: "hidden",
        }}
      >
        <Photo src="/assets/about-hero.png" alt="" placeholder="RedSwan headquarters lobby, Houston" priority={true} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right,#fff 0%,#fff 30%,rgba(255,255,255,.85) 46%,rgba(255,255,255,.42) 66%,rgba(255,255,255,.06) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top,#fff 0%,rgba(255,255,255,.6) 14%,rgba(255,255,255,.12) 36%,rgba(255,255,255,0) 56%)",
          }}
        />
      </div>
      <div
        className="content-wrap"
        style={{
          position: "relative",
          padding: "80px 48px 96px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "44px",
            alignItems: "start",
            marginBottom: "52px",
          }}
        >
          <div>
            <div
              className="eyebrow"
              style={{
                marginBottom: "20px",
              }}
            >
              Firm Foundation
            </div>
            <h1
              className="serif"
              style={{
                fontSize: "clamp(32px,4vw,50px)",
                lineHeight: 1.08,
                margin: "0 0 22px",
                maxWidth: "24ch",
              }}
            >
              Bridging institutional CRE with compliant capital markets.
            </h1>
            <p
              style={{
                fontSize: "15.5px",
                lineHeight: 1.7,
                margin: "0 0 18px",
                maxWidth: "52ch",
              }}
            >
              RedSwan provides a regulated distribution and servicing layer for private real estate equity, turning
              traditional ownership interests into digital securities that can be transferred through approved,
              restricted pathways.
            </p>
            <p
              style={{
                fontSize: "15.5px",
                lineHeight: 1.7,
                margin: "0 0 26px",
                maxWidth: "52ch",
              }}
            >
              RedSwan PC, Inc. is an SEC-registered investment adviser. Securities are offered through RedSwan Markets,
              LLC, member FINRA/SIPC, to family offices, institutions and accredited investors.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
              }}
            >
              <Button
                variant="light"
                href="https://app.rwa.xyz/real-estate"
                external={true}
                style={{
                  height: "46px",
                  padding: "0 24px",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                Verify live on RWA.xyz
              </Button>
              <Button
                variant="dark"
                href="/investments"
                style={{
                  height: "46px",
                  padding: "0 24px",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                Browse offerings
              </Button>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
            gap: "20px",
            marginBottom: "52px",
          }}
        >
          {FIRM_STATS.map((e) => (
            <div
              key={e.k}
              className="about-card"
              style={{
                padding: "24px 26px",
              }}
            >
              <div
                className="serif"
                style={{
                  fontSize: e.size,
                  lineHeight: 1.1,
                  marginBottom: "8px",
                }}
              >
                {e.v}
              </div>
              <div
                className="rs-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--rs-slate-500)",
                  lineHeight: 1.5,
                }}
              >
                {e.k}
              </div>
            </div>
          ))}
        </div>
        <div
          className="rs-mono"
          style={{
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--rs-slate-400)",
            marginBottom: "16px",
          }}
        >
          Regulatory stack & entity details
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {REGISTRATIONS.map((e) => (
            <article
              key={e.entity}
              className="about-card"
              style={{
                padding: "26px 28px",
                display: "grid",
                gridTemplateRows: "subgrid",
                gridRow: "span 3",
                rowGap: 0,
                alignContent: "start",
              }}
            >
              <div
                className="rs-mono"
                style={{
                  fontSize: "10.5px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--rs-red)",
                  marginBottom: "10px",
                }}
              >
                {e.title}
              </div>
              <h3
                className="serif"
                style={{
                  fontSize: "23px",
                  lineHeight: 1.18,
                  margin: "0 0 12px",
                  alignSelf: "start",
                }}
              >
                {e.entity}
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  lineHeight: 1.62,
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
          style={{
            paddingTop: "28px",
            borderTop: "1px solid var(--rs-slate-200)",
          }}
        >
          <div
            className="rs-mono"
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--rs-slate-400)",
              marginBottom: "16px",
            }}
          >
            Public records verification
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "16px",
            }}
          >
            {VERIFY_LINKS.map((e) => (
              <a
                key={e.name}
                href={e.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  padding: "16px 18px",
                  background: "var(--rs-white)",
                  border: "1px solid var(--rs-slate-200)",
                  borderRadius: "10px",
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: "13.5px",
                    fontWeight: 500,
                    marginBottom: "4px",
                  }}
                >
                  {e.name}
                  {" ↗"}
                </span>
                <span
                  className="rs-mono"
                  style={{
                    display: "block",
                    fontSize: "11px",
                    lineHeight: 1.5,
                    color: "var(--rs-slate-500)",
                  }}
                >
                  {e.note}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
