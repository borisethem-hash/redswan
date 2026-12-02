"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { JobApplyModal } from "@/components/forms/JobApplyModal";
import { EEO_STATEMENT, departmentLabel, jobMetaParts, jobSections, relatedJobs } from "@/lib/careers";

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return iso;
  }
}

// schema.org employmentType values for a display label such as "Full-time or Contract".
function employmentTypes(label = "") {
  const l = label.toLowerCase();
  const types = [];
  if (l.includes("full")) types.push("FULL_TIME");
  if (l.includes("part")) types.push("PART_TIME");
  if (l.includes("contract")) types.push("CONTRACTOR");
  return types.length === 1 ? types[0] : types;
}

const TEXT = { fontSize: "14.5px", lineHeight: 1.7, color: "var(--rs-slate-500)" };

function Block({ block }) {
  if (block.h) {
    return (
      <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--rs-ink)", margin: "20px 0 10px" }}>{block.h}</h3>
    );
  }
  if (block.p) return <p style={{ ...TEXT, margin: "0 0 14px" }}>{block.p}</p>;
  const ordered = Boolean(block.ol);
  const List = ordered ? "ol" : "ul";
  return (
    <List style={{ margin: "0 0 14px", paddingLeft: "1.25rem", listStyle: ordered ? "decimal" : "disc" }}>
      {(block.ol || block.ul).map((item, i) => (
        <li key={i} style={{ ...TEXT, fontSize: "14px", lineHeight: 1.6, marginBottom: "8px", paddingLeft: "2px" }}>
          {item}
        </li>
      ))}
    </List>
  );
}

function Section({ section }) {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h2 className="serif" style={{ fontSize: "21px", margin: "0 0 14px" }}>
        {section.title}
      </h2>
      {section.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Fact({ label, value }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "10px 0", borderBottom: "1px solid var(--rs-slate-200)" }}>
      <span className="rs-mono" style={{ fontSize: "10.5px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--rs-slate-400)" }}>
        {label}
      </span>
      <span style={{ fontSize: "13px", lineHeight: 1.5, color: "var(--rs-ink)", fontWeight: 500 }}>{value}</span>
    </div>
  );
}

export function JobPostingPage({ job }) {
  const [applyRole, setApplyRole] = useState(null);
  const related = relatedJobs(job, 3);
  const openApply = () => setApplyRole({ id: job.id, title: job.title });
  const sections = jobSections(job);
  const meta = jobMetaParts(job);
  const eyebrow = job.eyebrow || [departmentLabel(job.departmentId), job.team].filter(Boolean).join(" · ");

  // "Role details" box: the facts listed at the top of the job description; blank ones are skipped.
  const facts = [
    ["Position", job.title],
    ["Projects", job.projects],
    ["Team", job.team],
    ["Location", job.location],
    ["Workplace", job.workplace],
    ["Employment", job.type],
    ["Compensation", job.compensation],
    ["Level", job.level],
    ["Dev environment", job.devEnvironment],
    ["Tech focus", job.techFocus],
    ["Posted", job.postedAt && formatDate(job.postedAt)],
  ].filter(([, value]) => value);

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.postedAt,
    employmentType: employmentTypes(job.type),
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
            {eyebrow}
          </div>
          <h1 className="serif" style={{ fontSize: "clamp(28px,3.4vw,42px)", lineHeight: 1.12, margin: "0 0 18px", maxWidth: "22ch", color: "#fff" }}>
            {job.title}
          </h1>
          <div
            className="rs-mono"
            style={{ fontSize: "11.5px", letterSpacing: "0.06em", color: "rgba(255,255,255,.8)", display: "flex", flexWrap: "wrap", gap: "6px 12px", marginBottom: "24px" }}
          >
            {meta.map((part, i) => (
              <Fragment key={part}>
                {i > 0 && <span aria-hidden>·</span>}
                <span>{part}</span>
              </Fragment>
            ))}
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
            {/* Roles written as full sections open with their own overview, so the summary is only shown for the older format. */}
            {!job.sections && <p style={{ ...TEXT, fontSize: "15px", margin: "0 0 28px" }}>{job.summary}</p>}
            {sections.map((section) => (
              <Section key={section.title} section={section} />
            ))}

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
              {facts.map(([label, value]) => (
                <Fact key={label} label={label} value={value} />
              ))}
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
