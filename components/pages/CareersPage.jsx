"use client";

import { useState } from "react";
import { useTurnstile } from "@/components/forms/Turnstile";
import { ApiError, submitIntake } from "@/lib/intake";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const OPEN_ROLES = [
  {
    id: "ria-rep",
    title: "RIA Representative",
    department: "Investment Advisory",
    location: "Remote",
    type: "Part-Time",
    description:
      "Provide investment advisory oversight, client portfolio review, and onboarding support for tokenized commercial real estate offerings.",
    requirement: "Requires active FINRA Series 65 registration.",
  },
  {
    id: "bd-rep",
    title: "Broker Dealer Representative",
    department: "Capital Markets & Distribution",
    location: "Houston, TX (Office)",
    type: "Full-Time",
    description:
      "Engage accredited investors and institutional sponsors across primary syndication, capital placement, and digital equity structures.",
    requirement: "Requires active FINRA Series 7 (or equivalent) registration.",
  },
  {
    id: "sfo",
    title: "Senior Financial Officer",
    department: "Executive & Finance",
    location: "Remote",
    type: "Part-Time",
    description:
      "Lead institutional financial modeling, accounting workflows, and reporting across platform issuing entities and SPV structures.",
    requirement: "Demonstrated senior-level commercial real estate financial experience required.",
  },
];

export const CULTURE_POINTS = [
  {
    title: "New ideas welcome",
    body: "Everyone is an essential builder driving the future of digital real estate on compliant rails.",
  },
  {
    title: "Collaborative execution",
    body: "We prioritize transparent communication and bottom-up input from every technical and advisory team member.",
  },
  {
    title: "Institutional purpose",
    body: "Modernizing commercial real estate through tokenization, resource efficiency, and asset democratization.",
  },
];

export function CareersPage() {
  let [e, t] = useState(false),
    [n, r] = useState(false),
    [i, a] = useState(null),
    [o, s] = useState({
      name: "",
      email: "",
      phone: "",
      linkedin: "",
    }),
    [c, l] = useState(null),
    [u, d] = useState(false),
    [f, p] = useState(""),
    m = useTurnstile(),
    h = (e) => {
      a(e);
      t(true);
      r(false);
      s({
        name: "",
        email: "",
        phone: "",
        linkedin: "",
      });
      l(null);
      p("");
    },
    g = async () => {
      if (!o.name.trim() || !o.email.includes("@")) {
        p("Name and a valid email are required.");
        return;
      }
      let e = m.requireToken();
      if (e) {
        p(e);
        return;
      }
      d(true);
      p("");
      try {
        await submitIntake(
          "career_application",
          {
            candidate_name: o.name.trim(),
            candidate_email: o.email.trim(),
            candidate_phone: o.phone.trim(),
            linkedin_profile_url: o.linkedin.trim(),
            target_position_id: i?.id ?? "general_talent",
            target_position_title: i?.title ?? "General talent",
          },
          {
            file: c,
            captchaToken: m.token,
          },
        );
        r(true);
      } catch (e) {
        m.reset();
        p(e instanceof ApiError ? e.message : "Unable to submit application.");
      } finally {
        d(false);
      }
    };
  return (
    <>
      <PageHero
        variant="dark-photo"
        imageSrc="/assets/careers-hero.jpg"
        eyebrow="Careers & Talent"
        title="Build the infrastructure of digital real estate."
        lede={
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.65,
              color: "rgba(255,255,255,.78)",
              margin: 0,
              maxWidth: "56ch",
            }}
          >
            Join a team of commercial real estate leaders, securities compliance professionals, and technology builders
            modernizing private capital markets.
          </p>
        }
      />
      <section
        style={{
          background: "var(--rs-white)",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "56px 48px 96px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "20px",
              marginBottom: "48px",
            }}
          >
            {CULTURE_POINTS.map((e) => (
              <article
                key={e.title}
                className="about-card"
                style={{
                  padding: "24px",
                }}
              >
                <h3
                  className="serif"
                  style={{
                    fontSize: "19px",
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
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {OPEN_ROLES.map((e) => (
              <div
                key={e.id}
                className="about-card"
                style={{
                  padding: "24px 28px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    flex: 1,
                    minWidth: "min(240px, 100%)",
                  }}
                >
                  <h3
                    className="serif"
                    style={{
                      fontSize: "20px",
                      margin: "0 0 8px",
                    }}
                  >
                    {e.title}
                  </h3>
                  <div
                    className="rs-mono"
                    style={{
                      fontSize: "10.5px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--rs-slate-400)",
                      marginBottom: "10px",
                    }}
                  >
                    {e.department}
                    {" · "}
                    {e.location}
                    {" · "}
                    {e.type}
                  </div>
                  <p
                    style={{
                      fontSize: "13.5px",
                      lineHeight: 1.6,
                      color: "var(--rs-slate-500)",
                      margin: "0 0 8px",
                    }}
                  >
                    {e.description}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--rs-slate-400)",
                      margin: 0,
                    }}
                  >
                    {e.requirement}
                  </p>
                </div>
                <Button
                  variant="dark"
                  onClick={() => h(e)}
                  style={{
                    height: "44px",
                    padding: "0 24px",
                    fontSize: "13px",
                    fontWeight: 500,
                    flexShrink: 0,
                  }}
                >
                  Apply for role
                </Button>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "40px",
              border: "1px dashed var(--rs-slate-300)",
              borderRadius: "16px",
              padding: "32px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              background: "var(--rs-paper)",
            }}
          >
            <div
              style={{
                maxWidth: "600px",
              }}
            >
              <h3
                className="serif"
                style={{
                  fontSize: "19px",
                  lineHeight: 1.2,
                  margin: "0 0 8px",
                }}
              >
                Don't see your exact role?
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  lineHeight: 1.6,
                  color: "var(--rs-slate-500)",
                  margin: 0,
                }}
              >
                RedSwan is always seeking institutional real estate underwriters, engineers, and FINRA licensed capital
                markets specialists.
              </p>
            </div>
            <Button
              variant="light"
              onClick={() =>
                h({
                  id: "general_talent",
                  title: "General talent submission",
                  department: "Talent",
                  location: "Remote",
                  type: "Open",
                  description: "",
                  requirement: "",
                })
              }
              style={{
                height: "44px",
                padding: "0 24px",
                fontSize: "13px",
                fontWeight: 500,
                flexShrink: 0,
              }}
            >
              Submit general application
            </Button>
          </div>
        </div>
      </section>
      {e && (
        <div
          role="dialog"
          aria-modal="true"
          className="overlay-m"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(15,23,42,.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            overflowY: "auto",
          }}
          onClick={() => t(false)}
        >
          <div
            className="pv-scroll card-pad-m"
            style={{
              background: "#fff",
              borderRadius: "20px",
              maxWidth: "480px",
              width: "100%",
              maxHeight: "calc(100dvh - 48px)",
              overflowY: "auto",
              overscrollBehavior: "contain",
              padding: "32px",
              boxShadow: "var(--shadow-md)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {n ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "12px 0",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "rgba(16,163,74,.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                    color: "#10A34A",
                    fontSize: "20px",
                  }}
                >
                  ✓
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "20px",
                    margin: "0 0 8px",
                  }}
                >
                  Application received.
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--rs-slate-500)",
                    margin: "0 0 20px",
                  }}
                >
                  The talent team will follow up by email.
                </p>
                <Button
                  variant="light"
                  onClick={() => t(false)}
                  style={{
                    height: "42px",
                    padding: "0 20px",
                  }}
                >
                  Close
                </Button>
              </div>
            ) : (
              <>
                <div
                  className="rs-mono"
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--rs-red)",
                    marginBottom: "8px",
                  }}
                >
                  {i?.title}
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "21px",
                    margin: "0 0 20px",
                  }}
                >
                  Apply for this role.
                </h3>
                {[
                  {
                    id: "name",
                    label: "Full name",
                    type: "text",
                  },
                  {
                    id: "email",
                    label: "Email",
                    type: "email",
                  },
                  {
                    id: "phone",
                    label: "Phone number",
                    type: "tel",
                  },
                  {
                    id: "linkedin",
                    label: "LinkedIn profile URL",
                    type: "text",
                    placeholder: "https://linkedin.com/in/...",
                  },
                ].map((e) => (
                  <div
                    key={e.id}
                    style={{
                      marginBottom: "14px",
                    }}
                  >
                    <label className="lab" htmlFor={`apply-${e.id}`}>
                      {e.label}
                    </label>
                    <input
                      id={`apply-${e.id}`}
                      type={e.type}
                      className="fld"
                      placeholder={"placeholder" in e ? e.placeholder : undefined}
                      value={o[e.id]}
                      onChange={(t) =>
                        s((n) => ({
                          ...n,
                          [e.id]: t.target.value,
                        }))
                      }
                    />
                  </div>
                ))}
                <div
                  style={{
                    marginBottom: "22px",
                  }}
                >
                  <label className="lab">Resume / CV</label>
                  <label
                    style={{
                      display: "block",
                      border: "1.5px dashed #CFD0D4",
                      borderRadius: "10px",
                      padding: "18px",
                      textAlign: "center",
                      background: "var(--rs-paper)",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      style={{
                        display: "none",
                      }}
                      onChange={(e) => l(e.target.files?.[0] ?? null)}
                    />
                    <span
                      className="rs-mono"
                      style={{
                        fontSize: "12.5px",
                        color: c ? "var(--rs-ink)" : "var(--rs-slate-500)",
                      }}
                    >
                      {c?.name || "Click to attach a file (PDF, DOC)"}
                    </span>
                  </label>
                </div>
                <div
                  style={{
                    marginBottom: "16px",
                  }}
                >
                  {m.field}
                </div>
                {f && (
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--rs-red)",
                      margin: "0 0 12px",
                    }}
                    role="alert"
                  >
                    {f}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => void g()}
                  disabled={u || !m.ready}
                  className="pill pill-dark"
                  style={{
                    width: "100%",
                    height: "48px",
                    justifyContent: "center",
                    fontSize: "13.5px",
                    border: "none",
                    borderRadius: "999px",
                    background: "var(--rs-ink)",
                    color: "#fff",
                    cursor: u ? "not-allowed" : "pointer",
                    opacity: u ? 0.6 : 1,
                  }}
                >
                  {u ? "Submitting…" : "Submit application"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
