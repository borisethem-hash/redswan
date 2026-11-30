"use client";

import { useState } from "react";
import { useTurnstile } from "@/components/forms/Turnstile";
import { ApiError, submitIntake } from "@/lib/intake";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

export const RAISE_TYPES = ["Portfolio Recap", "Development / Acquisition Fund", "LP Equity Raise"];

export const DILIGENCE_DOCS = [
  "Trailing property financials & T12",
  "Current rent rolls",
  "Sponsor forecasted projections / pro forma",
  "Offering memorandum (OM) or pitch deck",
  "Existing loan documents / debt abstracts",
];

export const FORM_STEPS = [
  {
    num: "01",
    label: "Sponsor & property",
    tag: "Step 01",
    title: "Sponsor and property basics.",
    note: "The entity responsible for the raise, and the asset under consideration.",
    fields: [
      {
        id: "entity",
        label: "Sponsor entity name",
        placeholder: "Pacific Coast Hospitality Group, LLC",
        span: "span 2",
        req: true,
      },
      {
        id: "contact",
        label: "Lead contact",
        placeholder: "Jane Whitmore",
        req: true,
      },
      {
        id: "email",
        label: "Work email",
        type: "email",
        placeholder: "jane@sponsorfirm.com",
        hint: "Corporate email required",
        req: true,
      },
      {
        id: "phone",
        label: "Phone",
        type: "tel",
        placeholder: "+1 (555) 000-0000",
      },
      {
        id: "property",
        label: "Property name",
        placeholder: "Trinity Logistics Park",
        req: true,
      },
      {
        id: "address",
        label: "Property street address (city, state, zip)",
        placeholder: "e.g. 1400 Freight Row, Dallas, TX 75201",
        span: "span 2",
        req: true,
      },
      {
        id: "assetType",
        label: "Asset class",
        select: true,
        options: ["Multifamily", "Industrial & Logistics", "Hospitality", "Office", "Retail", "Mixed use", "Other"],
        span: "span 2",
        req: true,
      },
    ],
  },
  {
    num: "02",
    label: "Capital stack",
    tag: "Step 02",
    title: "Capital stack and financials.",
    note: "The existing lender is designed to stay in place. Lender consent requirements are reviewed deal by deal.",
    goalField: true,
    fields: [
      {
        id: "valuation",
        label: "Total valuation (USD)",
        placeholder: "$18,500,000",
        req: true,
        money: true,
      },
      {
        id: "raise",
        label: "Target capital raise (USD)",
        placeholder: "$5,600,000",
        req: true,
        money: true,
      },
      {
        id: "debt",
        label: "Existing debt balance (USD)",
        placeholder: "$10,200,000",
        money: true,
      },
      {
        id: "lender",
        label: "Lender name",
        placeholder: "Regional bank or agency lender",
      },
      {
        id: "noi",
        label: "Net operating income, NOI (USD)",
        placeholder: "$1,240,000",
        hint: "Trailing 12-month or in-place annualized",
        req: true,
        money: true,
      },
      {
        id: "yield",
        label: "Projected cash on cash yield (%)",
        placeholder: "7.94",
        hint: "Projections only, not a guarantee",
        req: true,
      },
    ],
  },
  {
    num: "03",
    label: "Submission",
    tag: "Step 03",
    title: "Submission and underwriting review.",
    note: "Documents are optional at this stage. Submissions without documents still enter review.",
    fields: [],
    upload: true,
  },
];

export function formatCurrency(e) {
  let t = String(e || "").replace(/[^0-9]/g, "");
  return t ? "$" + Number(t).toLocaleString("en-US") : "";
}

export function isStepComplete(e, t) {
  return e.fields
    .filter((e) => e.req)
    .every((e) => {
      let n = (t[e.id] || (e.select ? e.options?.[0] : "") || "").trim();
      return n ? e.type !== "email" || n.includes("@") : false;
    });
}

export function SubmitPropertyPage() {
  let [e, t] = useState(0),
    [n, r] = useState({
      assetType: "Multifamily",
      goal: "",
    }),
    [i, a] = useState(null),
    [o, s] = useState(false),
    [c, l] = useState(false),
    [u, d] = useState(""),
    f = useTurnstile(),
    p = FORM_STEPS[e],
    m = e === FORM_STEPS.length - 1,
    h = isStepComplete(p, n),
    g = async () => {
      if (!h) return;
      if (!m) {
        t(e + 1);
        return;
      }
      let r = f.requireToken();
      if (r) {
        d(r);
        return;
      }
      l(true);
      d("");
      try {
        await submitIntake(
          "property_submission",
          {
            sponsor_entity_name: n.entity || "",
            lead_contact: n.contact || "",
            corporate_email: n.email || "",
            phone_number: n.phone || "",
            property_name: n.property || "",
            property_address: n.address || "",
            asset_class: n.assetType || "",
            tokenization_goal: n.goal || "",
            total_valuation: n.valuation || "",
            target_raise: n.raise || "",
            existing_debt: n.debt || "",
            lender_name: n.lender || "",
            net_operating_income: n.noi || "",
            cash_on_cash_yield: n.yield || "",
          },
          {
            file: i,
            captchaToken: f.token,
          },
        );
        s(true);
      } catch (e) {
        f.reset();
        d(e instanceof ApiError ? e.message : "Unable to submit. Please try again.");
      } finally {
        l(false);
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
          minHeight: "480px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
          }}
        >
          <Photo src="/assets/sponsor-bg.png" alt="" placeholder="Sponsor hero" priority={true} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "linear-gradient(to top,rgba(8,12,22,.93) 0%,rgba(8,12,22,.72) 44%,rgba(8,12,22,.38) 100%)",
          }}
        />
        <div
          className="content-wrap"
          style={{
            position: "relative",
            padding: "104px 48px 88px",
          }}
        >
          <div
            style={{
              maxWidth: "660px",
              marginBottom: "52px",
            }}
          >
            <h1
              className="serif"
              style={{
                fontSize: "clamp(32px,4vw,48px)",
                lineHeight: 1.08,
                color: "#fff",
                margin: "0 0 20px",
              }}
            >
              Capital formation built for commercial real estate sponsors.
            </h1>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.68,
                color: "rgba(255,255,255,.82)",
                margin: "0 0 32px",
                maxWidth: "56ch",
              }}
            >
              Digitally syndicate equity or recapitalize gap debt while keeping GP control. Structures are designed to
              leave senior debt in place.
            </p>
            <Button
              variant="light"
              href="#intake"
              style={{
                height: "50px",
                padding: "0 28px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Submit a property →
            </Button>
          </div>
        </div>
      </section>
      <section
        id="intake"
        style={{
          background: "var(--rs-white)",
          scrollMarginTop: "110px",
        }}
      >
        <div
          className="content-wrap"
          style={{
            padding: "72px 48px 96px",
          }}
        >
          {o ? (
            <div
              style={{
                maxWidth: "520px",
                margin: "0 auto",
                textAlign: "center",
                padding: "48px 0",
              }}
            >
              <h2
                className="serif"
                style={{
                  fontSize: "28px",
                  margin: "0 0 12px",
                }}
              >
                Property memo submitted.
              </h2>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: "var(--rs-slate-500)",
                  margin: "0 0 24px",
                }}
              >
                Our capital markets team will review your submission and follow up if the asset meets current issuance
                criteria.
              </p>
              <Button
                variant="dark"
                href="/investments"
                style={{
                  height: "46px",
                  padding: "0 26px",
                }}
              >
                Browse offerings
              </Button>
            </div>
          ) : (
            <div
              className="stack-900 stack-900-gap"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(220px, 280px) 1fr",
                gap: "40px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {FORM_STEPS.map((r, i) => (
                  <button
                    key={r.num}
                    type="button"
                    className="step"
                    data-on={e === i}
                    data-done={i < e}
                    onClick={() => {
                      if (i <= e || isStepComplete(FORM_STEPS[e], n)) t(i);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span
                      className="dot"
                      style={{
                        width: "26px",
                        height: "26px",
                        borderRadius: "999px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        fontWeight: 600,
                        border: "1px solid var(--rs-slate-200)",
                        background: e === i ? "var(--rs-ink)" : i < e ? "rgba(224,32,52,.07)" : "var(--rs-white)",
                        borderColor: e === i ? "var(--rs-ink)" : i < e ? "var(--rs-red)" : "var(--rs-slate-200)",
                        color: e === i ? "#fff" : i < e ? "var(--rs-red)" : "var(--rs-slate-400)",
                      }}
                    >
                      {r.num}
                    </span>
                    <span
                      style={{
                        fontSize: "12.5px",
                        fontWeight: 500,
                        color: e === i ? "var(--rs-ink)" : "var(--rs-slate-400)",
                      }}
                    >
                      {r.label}
                    </span>
                  </button>
                ))}
              </div>
              <div
                className="about-card card-pad-m"
                style={{
                  padding: "32px 34px",
                }}
              >
                <div
                  className="rs-mono"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--rs-red)",
                    marginBottom: "10px",
                  }}
                >
                  {p.tag}
                </div>
                <h2
                  className="serif"
                  style={{
                    fontSize: "24px",
                    margin: "0 0 8px",
                  }}
                >
                  {p.title}
                </h2>
                <p
                  style={{
                    fontSize: "13.5px",
                    lineHeight: 1.6,
                    color: "var(--rs-slate-500)",
                    margin: "0 0 24px",
                  }}
                >
                  {p.note}
                </p>
                {p.goalField && (
                  <div
                    style={{
                      marginBottom: "20px",
                    }}
                  >
                    <span className="lab">Tokenization goal</span>
                    <input
                      className="fld"
                      style={{
                        marginBottom: "10px",
                      }}
                      placeholder="Describe the raise objective"
                      value={n.goal ?? ""}
                      onChange={(e) =>
                        r((t) => ({
                          ...t,
                          goal: e.target.value,
                        }))
                      }
                    />
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      {RAISE_TYPES.map((e) => (
                        <button
                          key={e}
                          type="button"
                          className={`chip${n.goal === e ? " active" : ""}`}
                          onClick={() =>
                            r((t) => ({
                              ...t,
                              goal: e,
                            }))
                          }
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {p.upload ? (
                  <>
                    <div
                      style={{
                        marginBottom: "20px",
                      }}
                    >
                      <div
                        className="lab"
                        style={{
                          marginBottom: "10px",
                        }}
                      >
                        Suggested diligence package
                      </div>
                      <ul
                        style={{
                          margin: 0,
                          padding: "0 0 0 18px",
                          color: "var(--rs-slate-500)",
                          fontSize: "13px",
                          lineHeight: 1.7,
                        }}
                      >
                        {DILIGENCE_DOCS.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                    <label
                      style={{
                        display: "block",
                        border: "1px dashed var(--rs-slate-300)",
                        borderRadius: "14px",
                        padding: "36px 24px",
                        textAlign: "center",
                        cursor: "pointer",
                        background: "var(--rs-paper)",
                      }}
                    >
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        style={{
                          display: "none",
                        }}
                        onChange={(e) => a(e.target.files?.[0] ?? null)}
                      />
                      <span
                        style={{
                          fontSize: "13px",
                          color: "var(--rs-slate-500)",
                        }}
                      >
                        {i?.name || "Drop a PDF here, or click to browse"}
                      </span>
                    </label>
                  </>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                      gap: "14px",
                    }}
                  >
                    {p.fields.map((e) => (
                      <div
                        key={e.id}
                        style={{
                          gridColumn: e.span === "span 2" ? "1 / -1" : undefined,
                        }}
                      >
                        <label className="lab" htmlFor={`sf-${e.id}`}>
                          {e.label}
                          {e.req ? (
                            <span
                              style={{
                                color: "var(--rs-red)",
                              }}
                            >
                              {" *"}
                            </span>
                          ) : null}
                        </label>
                        {e.select ? (
                          <select
                            id={`sf-${e.id}`}
                            className="fld"
                            value={n[e.id] ?? e.options?.[0]}
                            onChange={(t) =>
                              r((n) => ({
                                ...n,
                                [e.id]: t.target.value,
                              }))
                            }
                          >
                            {e.options?.map((e) => (
                              <option key={e} value={e}>
                                {e}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={`sf-${e.id}`}
                            type={e.money ? "text" : (e.type ?? "text")}
                            className="fld"
                            placeholder={e.placeholder}
                            value={n[e.id] ?? ""}
                            onChange={(t) => {
                              let n = t.target.value;
                              r((t) => ({
                                ...t,
                                [e.id]: e.money ? formatCurrency(n) : n,
                              }));
                            }}
                          />
                        )}
                        {e.hint && (
                          <p
                            style={{
                              fontSize: "11px",
                              color: "var(--rs-slate-400)",
                              margin: "6px 0 0",
                            }}
                          >
                            {e.hint}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {m ? (
                  <div
                    style={{
                      marginTop: "20px",
                    }}
                  >
                    {f.field}
                  </div>
                ) : null}
                {u && (
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--rs-red)",
                      margin: "16px 0 0",
                    }}
                    role="alert"
                  >
                    {u}
                  </p>
                )}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    marginTop: "28px",
                  }}
                >
                  <Button
                    variant="light"
                    disabled={e === 0}
                    onClick={() => e > 0 && t(e - 1)}
                    style={{
                      height: "44px",
                      padding: "0 22px",
                      opacity: e === 0 ? 0.45 : 1,
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="dark"
                    disabled={!h || c || (m && !f.ready)}
                    onClick={() => void g()}
                    style={{
                      height: "44px",
                      padding: "0 24px",
                      opacity: h && !c && (!m || f.ready) ? 1 : 0.45,
                      cursor: h && !c && (!m || f.ready) ? "pointer" : "not-allowed",
                    }}
                  >
                    {c ? "Submitting…" : m ? "Submit property memo for underwriting review →" : "Continue →"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
