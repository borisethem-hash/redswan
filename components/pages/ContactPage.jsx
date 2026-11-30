"use client";

import { useState } from "react";
import { useTurnstile } from "@/components/forms/Turnstile";
import { ApiError, submitIntake } from "@/lib/intake";
import { Button } from "@/components/ui/Button";

export const CONTACT_TOPICS = ["Investing", "Property tokenization", "Partnership", "Media / press"];

export function ContactPage() {
  let [e, t] = useState(""),
    [n, r] = useState({
      full_name: "",
      email: "",
      company: "",
      location: "",
      message: "",
    }),
    [i, a] = useState({}),
    [o, s] = useState(false),
    [c, l] = useState(false),
    [u, d] = useState(""),
    f = useTurnstile(),
    p = (e, t) => {
      r((n) => ({
        ...n,
        [e]: t,
      }));
    },
    m = () => {
      let t = {};
      if (!n.full_name.trim()) t.full_name = true;
      if (!n.email.trim() || !n.email.includes("@")) t.email = true;
      if (!n.message.trim()) t.message = true;
      if (!e) t.inquiry_type = true;
      a(t);
      return Object.keys(t).length === 0;
    },
    h = async () => {
      if (!m()) return;
      let t = f.requireToken();
      if (t) {
        d(t);
        return;
      }
      s(true);
      d("");
      try {
        await submitIntake(
          "public_contact",
          {
            inquiry_type: e,
            full_name: n.full_name.trim(),
            work_email: n.email.trim(),
            company_entity: n.company.trim(),
            location: n.location.trim(),
            message: n.message.trim(),
          },
          {
            captchaToken: f.token,
          },
        );
        l(true);
      } catch (e) {
        f.reset();
        d(e instanceof ApiError ? e.message : "Unable to send message. Please try again.");
      } finally {
        s(false);
      }
    };
  return (
    <section
      className="inset-m"
      style={{
        background: "var(--rs-paper)",
        minHeight: "70vh",
        padding: "56px 24px 96px",
      }}
    >
      <div
        className="card-pad-m"
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          background: "#fff",
          border: "1px solid #E2E5EA",
          borderRadius: "20px",
          padding: "36px",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        {c ? (
          <div
            style={{
              textAlign: "center",
              padding: "24px 0",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "rgba(16,163,74,.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 18px",
                color: "#10A34A",
                fontSize: "22px",
              }}
            >
              ✓
            </div>
            <h1
              className="serif"
              style={{
                fontSize: "22px",
                margin: "0 0 8px",
              }}
            >
              Request received.
            </h1>
            <p
              style={{
                fontSize: "13.5px",
                color: "var(--rs-slate-500)",
                margin: "0 0 24px",
              }}
            >
              The team will follow up by email within one business day.
            </p>
            <Button
              variant="light"
              href="/"
              style={{
                height: "42px",
                padding: "0 20px",
              }}
            >
              Back to home
            </Button>
          </div>
        ) : (
          <>
            <div
              className="eyebrow"
              style={{
                marginBottom: "8px",
              }}
            >
              Contact
            </div>
            <h1
              className="serif"
              style={{
                fontSize: "22px",
                margin: "0 0 22px",
              }}
            >
              Talk to the capital markets team.
            </h1>
            <div
              style={{
                marginBottom: "18px",
              }}
            >
              <label
                className="lab"
                style={{
                  marginBottom: "8px",
                  display: "block",
                }}
              >
                {"Inquiry type "}
                <span
                  style={{
                    color: "var(--rs-red)",
                  }}
                >
                  *
                </span>
              </label>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {CONTACT_TOPICS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`chip${e === n ? " active" : ""}`}
                    onClick={() => t(n)}
                    style={
                      e === n
                        ? {
                            background: "rgba(224,32,52,.08)",
                            borderColor: "var(--rs-red)",
                            color: "var(--rs-red)",
                          }
                        : undefined
                    }
                  >
                    {n}
                  </button>
                ))}
              </div>
              {i.inquiry_type && (
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "var(--rs-red)",
                    marginTop: "5px",
                  }}
                >
                  Required
                </div>
              )}
            </div>
            <div
              className="stack-560"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <div>
                <label className="lab" htmlFor="c-name">
                  {"Full name "}
                  <span
                    style={{
                      color: "var(--rs-red)",
                    }}
                  >
                    *
                  </span>
                </label>
                <input
                  id="c-name"
                  className="fld"
                  value={n.full_name}
                  onChange={(e) => p("full_name", e.target.value)}
                  style={
                    i.full_name
                      ? {
                          borderColor: "var(--rs-red)",
                        }
                      : undefined
                  }
                />
                {i.full_name && (
                  <div
                    style={{
                      fontSize: "11.5px",
                      color: "var(--rs-red)",
                      marginTop: "5px",
                    }}
                  >
                    Required
                  </div>
                )}
              </div>
              <div>
                <label className="lab" htmlFor="c-email">
                  {"Work email "}
                  <span
                    style={{
                      color: "var(--rs-red)",
                    }}
                  >
                    *
                  </span>
                </label>
                <input
                  id="c-email"
                  type="email"
                  className="fld"
                  value={n.email}
                  onChange={(e) => p("email", e.target.value)}
                  style={
                    i.email
                      ? {
                          borderColor: "var(--rs-red)",
                        }
                      : undefined
                  }
                />
                {i.email && (
                  <div
                    style={{
                      fontSize: "11.5px",
                      color: "var(--rs-red)",
                      marginTop: "5px",
                    }}
                  >
                    Required
                  </div>
                )}
              </div>
            </div>
            <div
              className="stack-560"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <div>
                <label className="lab" htmlFor="c-company">
                  Company / entity
                </label>
                <input
                  id="c-company"
                  className="fld"
                  value={n.company}
                  onChange={(e) => p("company", e.target.value)}
                />
              </div>
              <div>
                <label className="lab" htmlFor="c-location">
                  Location
                </label>
                <input
                  id="c-location"
                  className="fld"
                  value={n.location}
                  onChange={(e) => p("location", e.target.value)}
                />
              </div>
            </div>
            <div
              style={{
                marginBottom: "22px",
              }}
            >
              <label className="lab" htmlFor="c-message">
                {"Message "}
                <span
                  style={{
                    color: "var(--rs-red)",
                  }}
                >
                  *
                </span>
              </label>
              <textarea
                id="c-message"
                className="fld"
                rows={4}
                value={n.message}
                onChange={(e) => p("message", e.target.value)}
                style={
                  i.message
                    ? {
                        borderColor: "var(--rs-red)",
                      }
                    : undefined
                }
              />
              {i.message && (
                <div
                  style={{
                    fontSize: "11.5px",
                    color: "var(--rs-red)",
                    marginTop: "5px",
                  }}
                >
                  Required
                </div>
              )}
            </div>
            <div
              style={{
                marginBottom: "16px",
              }}
            >
              {f.field}
            </div>
            {u && (
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--rs-red)",
                  margin: "0 0 14px",
                }}
                role="alert"
              >
                {u}
              </p>
            )}
            <button
              type="button"
              onClick={() => void h()}
              disabled={o || !f.ready}
              style={{
                width: "100%",
                height: "50px",
                borderRadius: "999px",
                background: "var(--rs-red)",
                color: "#fff",
                fontFamily: "var(--font-sans)",
                fontSize: "14.5px",
                fontWeight: 500,
                border: "none",
                cursor: o ? "not-allowed" : "pointer",
                opacity: o ? 0.55 : 1,
              }}
            >
              {o ? "Sending…" : "Send message"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
