"use client";

import { useEffect, useMemo, useRef } from "react";
import { Button } from "@/components/ui/Button";

export const CALENDLY_SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

export const CALENDLY_URL = "https://calendly.com/d/d35r-wnc-5m2/redswan-investor-call";

export function loadCalendly() {
  let e = document.querySelector(`script[src="${CALENDLY_SCRIPT_SRC}"]`);
  return e
    ? window.Calendly
      ? Promise.resolve()
      : new Promise((t, n) => {
          e.addEventListener("load", () => t(), {
            once: true,
          });
          e.addEventListener("error", () => n(Error("Calendly script failed")), {
            once: true,
          });
        })
    : new Promise((e, t) => {
        let n = document.createElement("script");
        n.src = CALENDLY_SCRIPT_SRC;
        n.async = true;
        n.onload = () => e();
        n.onerror = () => t(Error("Calendly script failed"));
        document.body.appendChild(n);
      });
}

export function CalendlyEmbed({ name, email, height = 700 }) {
  let r = useRef(null),
    i = useMemo(() => {
      let n = new URL(CALENDLY_URL);
      n.searchParams.set("primary_color", "e02034");
      if (name?.trim()) n.searchParams.set("name", name.trim());
      if (email?.trim()) n.searchParams.set("email", email.trim());
      return n.toString();
    }, [name, email]);
  useEffect(() => {
    let e = r.current;
    if (!e) return;
    let t = false;
    e.innerHTML = "";
    loadCalendly()
      .then(() => {
        if (!(t || !r.current)) {
          if (window.Calendly?.initInlineWidget)
            window.Calendly.initInlineWidget({
              url: i,
              parentElement: r.current,
            });
          else {
            let e = document.createElement("div");
            e.className = "calendly-inline-widget";
            e.dataset.url = i;
            e.style.minWidth = "min(320px, 100%)";
            e.style.height = `${height}px`;
            r.current.appendChild(e);
          }
        }
      })
      .catch(() => {
        if (!(t || !r.current))
          r.current.innerHTML =
            '<p style="font-size:14px;color:#64748B;padding:24px;text-align:center;">Unable to load the scheduling calendar. Please try again later.</p>';
      });
    return () => {
      t = true;
    };
  }, [i, height]);
  return (
    <div
      ref={r}
      className="calendly-inline-widget"
      data-url={i}
      style={{
        minWidth: "min(320px, 100%)",
        height: `${height}px`,
        width: "100%",
      }}
    />
  );
}

export function ScheduleCallPage() {
  return (
    <section
      style={{
        background: "var(--rs-paper)",
        minHeight: "70vh",
        padding: "56px 24px 96px",
      }}
    >
      <div
        style={{
          maxWidth: "920px",
          margin: "0 auto",
        }}
      >
        <header data-hero>
          <div
            className="eyebrow"
            style={{
              marginBottom: "10px",
            }}
          >
            Capital Markets & Investor Relations
          </div>
          <h1
            className="serif"
            style={{
              fontSize: "clamp(26px,3vw,34px)",
              lineHeight: 1.15,
              color: "var(--rs-ink)",
              margin: "0 0 12px",
            }}
          >
            Schedule an investor call.
          </h1>
          <p
            style={{
              fontSize: "14.5px",
              lineHeight: 1.65,
              color: "var(--rs-slate-500)",
              margin: "0 0 28px",
              maxWidth: "58ch",
            }}
          >
            Speak with RedSwan capital markets about marketplace access, accreditation, and active offerings.
          </p>
        </header>
        <div
          style={{
            background: "#fff",
            border: "1px solid #E2E5EA",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "var(--shadow-sm)",
            marginBottom: "24px",
          }}
        >
          <CalendlyEmbed />
        </div>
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
    </section>
  );
}
