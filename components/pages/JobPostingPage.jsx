"use client";

import { useState } from "react";
import Link from "next/link";
import { JobApplyModal } from "@/components/forms/JobApplyModal";
import { EEO_STATEMENT, departmentLabel, relatedJobs } from "@/lib/careers";

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return iso;
  }
}

function Section({ title, items }) {
  if (!items?.length) return null;
  return (
    <div style={{ marginBottom: "28px" }}>
      <h2 className="serif" style={{ fontSize: "19px", margin: "0 0 12px" }}>
        {title}
      </h2>
      <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "flex", flexDirection: "column", gap: "8px" }}>
        {items.map((item, i) => (
          <li key={i} style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--rs-slate-500)" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Fact({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "10px 0", borderBottom: "1px solid var(--rs-slate-200)" }}>
      <span className="rs-mono" style={{ fontSize: "10.5px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--rs-slate-400)" }}>
        {label}
      </span>
      <span style={{ fontSize: "13px", color: "var(--rs-ink)", textAlign: "right", fontWeight: 500 }}>{value}</span>
    </div>
  );
}

export function JobPostingPage({ job }) {
  const [applyRole, setApplyRole] = useState(null);
  const related = relatedJobs(job, 3);
  const openApply = () => setApplyRole({ id: job.id, title: job.title });

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.postedAt,
    // schema.org expects FULL_TIME / PART_TIME rather than the display label.
    employmentType: job.type.toUpperCase().replace(/-/g, "_"),
    hiringOrganization: { "@type": "Organization", name: "RedSwan Digital Real Estate" },
    // Every role is fully remote and open worldwide, so there is no office address or country restriction.
    jobLocationType: "TELECOMMUTE",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <section data-hero style={{ background: "var(--rs-ink)", color: "#fff" }}>
        <div className="content-wrap" style={{ padding: "40px 48px 44px" }}>
          <Link
            href="/about/careers"
            className="rs-mono"
            style={{ fontSize: "11.5px", letterSpacing: "0.06em", color: "rgba(255,255,255,.7)", textDecoration: "none" }}
          >
            ← All open roles
          </Link>
          <div className="eyebrow-dark" style={{ margin: "20px 0 12px" }}>
            {departmentLabel(job.departmentId)} · {job.team}
          </div>
          <h1 className="serif" style={{ fontSize: "clamp(28px,3.4vw,42px)", lineHeight: 1.12, margin: "0 0 18px", maxWidth: "22ch", color: "#fff" }}>
            {job.title}
          </h1>
          <div
            className="rs-mono"
            style={{ fontSize: "11.5px", letterSpacing: "0.06em", color: "rgba(255,255,255,.8)", display: "flex", flexWrap: "wrap", gap: "6px 12px", marginBottom: "24px" }}
          >
            <span>{job.location}</span>
            <span aria-hidden>·</span>
            <span>{job.workplace}</span>
            <span aria-hidden>·</span>
            <span>{job.type}</span>
            <span aria-hidden>·</span>
            <span>{job.level}</span>
          </div>
          <button
            type="button"
            onClick={openApply}
            className="pill"
            style={{ height: "46px", padding: "0 28px", fontSize: "13.5px", fontWeight: 500, border: "none", background: "var(--rs-red)", color: "#fff" }}
          >
            Apply for this role
          </button>
        </div>
      </section>

      {/* Body */}
      <section style={{ background: "var(--rs-white)" }}>
        <div
          className="content-wrap careers-detail-grid"
          style={{ padding: "48px 48px 88px", display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: "48px", alignItems: "start" }}
        >
          <div className="pv-rise">
            <p style={{ fontSize: "15px", lineHeight: 1.7, color: "var(--rs-slate-500)", margin: "0 0 28px" }}>{job.summary}</p>
            <Section title="What you'll do" items={job.responsibilities} />
            <Section title="What we're looking for" items={job.requirements} />
            <Section title="Nice to have" items={job.niceToHave} />

            <div style={{ marginTop: "8px" }}>
              <button
                type="button"
                onClick={openApply}
                className="pill pill-dark"
                style={{ height: "46px", padding: "0 28px", fontSize: "13.5px", fontWeight: 500, border: "none" }}
              >
                Apply for this role
              </button>
            </div>

            <p
              style={{
                fontSize: "12px",
                lineHeight: 1.7,
                color: "var(--rs-slate-400)",
                margin: "32px 0 0",
                paddingTop: "20px",
                borderTop: "1px solid var(--rs-slate-200)",
              }}
            >
              {EEO_STATEMENT}
            </p>
          </div>

          {/* Sidebar */}
          <aside className="pv-rise">
            <div className="about-card" style={{ padding: "24px", marginBottom: "20px" }}>
              <h2 className="serif" style={{ fontSize: "16px", margin: "0 0 10px" }}>
                Role details
              </h2>
              <Fact label="Department" value={departmentLabel(job.departmentId)} />
              <Fact label="Team" value={job.team} />
              <Fact label="Location" value={job.location} />
              <Fact label="Workplace" value={job.workplace} />
              <Fact label="Type" value={job.type} />
              <Fact label="Level" value={job.level} />
              <Fact label="Posted" value={formatDate(job.postedAt)} />
            </div>

            {related.length > 0 && (
              <div className="about-card" style={{ padding: "24px" }}>
                <h2 className="serif" style={{ fontSize: "16px", margin: "0 0 14px" }}>
                  More in {departmentLabel(job.departmentId)}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/about/careers/${r.id}`}
                      style={{ textDecoration: "none", display: "block" }}
                    >
                      <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--rs-ink)", marginBottom: "3px" }}>{r.title}</div>
                      <div className="rs-mono" style={{ fontSize: "11px", color: "var(--rs-slate-400)" }}>
                        {r.location} · {r.type}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      <JobApplyModal role={applyRole} onClose={() => setApplyRole(null)} />
    </>
  );
}
