import Link from "next/link";
import { DISCLAIMER, FOOTER_COLUMNS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "var(--rs-paper)",
        borderTop: "1px solid var(--rs-slate-200)",
      }}
    >
      <div
        className="content-wrap"
        style={{
          padding: "64px 48px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--rs-slate-200)",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <img
              src="/assets/redswan-lockup.png"
              alt="RedSwan"
              loading="lazy"
              decoding="async"
              style={{
                height: "72px",
                width: "auto",
                objectFit: "contain",
              }}
            />
          </Link>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <a
                href="https://x.com/RedSwanDigital"
                target="_blank"
                rel="noopener noreferrer"
                title="RedSwan on X"
                aria-label="RedSwan on X"
                className="footer-social"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/redswandigitalre/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                title="RedSwan on LinkedIn"
                aria-label="RedSwan on LinkedIn"
                className="footer-social"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.5 9.5h5V21h-5V9.5Zm7 0h4.8v1.6h.07a5.3 5.3 0 0 1 4.73-2.5c3.4 0 4.4 2.1 4.4 5.4V21h-5v-5.6c0-1.4-.5-2.4-1.8-2.4-1.1 0-1.9.8-2.2 1.6V21h-5V9.5Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-cols">
          <p
            style={{
              fontSize: "13px",
              lineHeight: 1.65,
              color: "var(--rs-slate-500)",
              maxWidth: "34ch",
              margin: 0,
            }}
          >
            Institutional real estate distributed and serviced on regulated digital rails. Since 2018.
          </p>
          {FOOTER_COLUMNS.map((e) => (
            <div key={e.head}>
              <div
                className="eyebrow"
                style={{
                  color: "var(--rs-slate-700)",
                  marginBottom: "16px",
                }}
              >
                {e.head}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "11px",
                }}
              >
                {e.links.map((e) => (
                  <Link
                    key={e.label}
                    href={e.href}
                    className="footer-link"
                    style={{
                      fontSize: "13px",
                      color: "var(--rs-slate-500)",
                      textDecoration: "none",
                    }}
                  >
                    {e.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: "1px solid var(--rs-slate-200)",
            paddingTop: "28px",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              lineHeight: 1.6,
              color: "#64748B",
              margin: "0 0 20px",
            }}
          >
            {DISCLAIMER}
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "16px",
              fontSize: "11.5px",
              color: "var(--rs-slate-400)",
            }}
          >
            <span>© 2026 RedSwan Digital Real Estate. All rights reserved.</span>
            <span
              style={{
                display: "inline-flex",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/privacy"
                className="footer-link"
                style={{
                  color: "var(--rs-slate-400)",
                  textDecoration: "none",
                }}
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="footer-link"
                style={{
                  color: "var(--rs-slate-400)",
                  textDecoration: "none",
                }}
              >
                Terms
              </Link>
              <a
                href="#"
                className="footer-link"
                style={{
                  color: "var(--rs-slate-400)",
                  textDecoration: "none",
                }}
              >
                Form CRS
              </a>
              <a
                href="#"
                className="footer-link"
                style={{
                  color: "var(--rs-slate-400)",
                  textDecoration: "none",
                }}
              >
                Disclosures
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
