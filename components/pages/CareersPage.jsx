"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { JobApplyModal } from "@/components/forms/JobApplyModal";
import { DEPARTMENTS, JOBS, countByDepartment, filterJobs } from "@/lib/careers";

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

const GENERAL_ROLE = { id: "general_talent", title: "General talent submission" };

function MetaLine({ job }) {
  return (
    <div
      className="rs-mono"
      style={{
        fontSize: "10.5px",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--rs-slate-400)",
        display: "flex",
        flexWrap: "wrap",
        gap: "6px 10px",
      }}
    >
      <span>{job.location}</span>
      <span aria-hidden>·</span>
      <span>{job.workplace}</span>
      <span aria-hidden>·</span>
      <span>{job.type}</span>
      <span aria-hidden>·</span>
      <span>{job.level}</span>
    </div>
  );
}

function JobCard({ job, onApply }) {
  return (
    <div
      className="about-card"
      style={{
        padding: "22px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "18px",
      }}
    >
      <div style={{ flex: 1, minWidth: "min(260px, 100%)" }}>
        <Link
          href={`/about/careers/${job.id}`}
          className="serif"
          style={{ fontSize: "19px", display: "inline-block", margin: "0 0 8px", lineHeight: 1.2 }}
        >
          {job.title}
        </Link>
        <div style={{ marginBottom: "10px" }}>
          <MetaLine job={job} />
        </div>
        <p style={{ fontSize: "13px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0, maxWidth: "70ch" }}>
          {job.summary}
        </p>
      </div>
      <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
        <Link
          href={`/about/careers/${job.id}`}
          className="pill pill-hair"
          style={{ height: "40px", padding: "0 18px", fontSize: "12.5px", fontWeight: 500 }}
        >
          View role
        </Link>
        <button
          type="button"
          onClick={() => onApply({ id: job.id, title: job.title })}
          className="pill pill-dark"
          style={{ height: "40px", padding: "0 18px", fontSize: "12.5px", fontWeight: 500, border: "none" }}
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export function CareersPage() {
  const [query, setQuery] = useState("");
  const [departmentId, setDepartmentId] = useState("all");
  const [applyRole, setApplyRole] = useState(null);

  const counts = useMemo(() => countByDepartment(), []);
  const featured = useMemo(() => JOBS.filter((j) => j.featured), []);

  const results = useMemo(() => filterJobs(JOBS, { query, departmentId }), [query, departmentId]);

  // Group results by department, preserving the DEPARTMENTS order.
  const grouped = useMemo(() => {
    return DEPARTMENTS.map((dept) => ({
      dept,
      jobs: results.filter((j) => j.departmentId === dept.id),
    })).filter((g) => g.jobs.length > 0);
  }, [results]);

  const isFiltering = query.trim() !== "" || departmentId !== "all";

  return (
    <>
      <PageHero
        variant="dark-photo"
        imageSrc="/assets/careers-hero.jpg"
        eyebrow="Careers & Talent"
        title="Build the infrastructure of digital real estate."
        lede={
          <p style={{ fontSize: "15px", lineHeight: 1.65, color: "rgba(255,255,255,.78)", margin: 0, maxWidth: "56ch" }}>
            Join a team of commercial real estate leaders, securities compliance professionals, and technology builders
            modernizing private capital markets — with blockchain engineering at the core.
          </p>
        }
      />

      <section style={{ background: "var(--rs-white)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px 96px" }}>
          {/* Culture */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "20px",
              marginBottom: "44px",
            }}
          >
            {CULTURE_POINTS.map((c) => (
              <article key={c.title} className="about-card" style={{ padding: "24px" }}>
                <h3 className="serif" style={{ fontSize: "19px", margin: "0 0 10px" }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0 }}>{c.body}</p>
              </article>
            ))}
          </div>

          {/* Featured blockchain roles — hidden while searching/filtering */}
          {!isFiltering && featured.length > 0 && (
            <div style={{ marginBottom: "44px" }}>
              <div className="eyebrow" style={{ color: "var(--rs-red)", marginBottom: "16px" }}>
                Featured · Blockchain Engineering
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                  gap: "18px",
                }}
              >
                {featured.map((job) => (
                  <Link
                    key={job.id}
                    href={`/about/careers/${job.id}`}
                    className="about-card"
                    style={{
                      display: "block",
                      padding: "24px",
                      textDecoration: "none",
                      background: "var(--rs-ink)",
                      borderColor: "var(--rs-ink)",
                      color: "#fff",
                    }}
                  >
                    <div
                      className="rs-mono"
                      style={{
                        fontSize: "10px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--rs-red-light)",
                        marginBottom: "10px",
                      }}
                    >
                      {job.team}
                    </div>
                    <h3 className="serif" style={{ fontSize: "22px", margin: "0 0 10px", color: "#fff" }}>
                      {job.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "13px",
                        lineHeight: 1.6,
                        color: "rgba(255,255,255,.72)",
                        margin: "0 0 14px",
                      }}
                    >
                      {job.summary}
                    </p>
                    <span
                      className="rs-mono"
                      style={{ fontSize: "11px", color: "rgba(255,255,255,.85)", letterSpacing: "0.05em" }}
                    >
                      {job.location} · {job.workplace} · {job.type} →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Search + section filter */}
          <div style={{ marginBottom: "26px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ position: "relative", flex: 1, minWidth: "min(280px, 100%)" }}>
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search roles, teams, locations…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search open roles"
                  style={{ paddingLeft: "42px" }}
                />
                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--rs-slate-400)",
                    fontSize: "15px",
                  }}
                >
                  ⌕
                </span>
              </div>
              <div
                className="rs-mono"
                style={{ fontSize: "12px", color: "var(--rs-slate-400)", whiteSpace: "nowrap" }}
                aria-live="polite"
              >
                {results.length} {results.length === 1 ? "role" : "roles"}
              </div>
            </div>

            <div className="scroll-row" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <button
                type="button"
                className={`chip${departmentId === "all" ? " active" : ""}`}
                onClick={() => setDepartmentId("all")}
              >
                All departments ({JOBS.length})
              </button>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  className={`chip${departmentId === dept.id ? " active" : ""}`}
                  onClick={() => setDepartmentId(dept.id)}
                >
                  {dept.label} ({counts[dept.id] || 0})
                </button>
              ))}
            </div>
          </div>

          {/* Grouped results */}
          {grouped.length === 0 ? (
            <div
              className="about-card"
              style={{ padding: "40px", textAlign: "center", color: "var(--rs-slate-500)" }}
            >
              <p style={{ margin: "0 0 6px", fontSize: "15px", color: "var(--rs-ink)" }}>No roles match your search.</p>
              <p style={{ margin: 0, fontSize: "13px" }}>
                Try a different term or clear the filters — or submit a general application below.
              </p>
            </div>
          ) : (
            grouped.map(({ dept, jobs }) => (
              <section key={dept.id} style={{ marginBottom: "40px" }} aria-label={dept.label}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: "16px",
                    paddingBottom: "12px",
                    marginBottom: "16px",
                    borderBottom: "1px solid var(--rs-slate-200)",
                  }}
                >
                  <h2 className="serif" style={{ fontSize: "22px", margin: 0 }}>
                    {dept.label}
                  </h2>
                  <span className="rs-mono" style={{ fontSize: "11.5px", color: "var(--rs-slate-400)", whiteSpace: "nowrap" }}>
                    {jobs.length} open
                  </span>
                </div>
                <p style={{ fontSize: "13px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: "0 0 18px", maxWidth: "80ch" }}>
                  {dept.blurb}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {jobs.map((job) => (
                    <JobCard key={job.id} job={job} onApply={setApplyRole} />
                  ))}
                </div>
              </section>
            ))
          )}

          {/* General application */}
          <div
            style={{
              marginTop: "8px",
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
            <div style={{ maxWidth: "600px" }}>
              <h3 className="serif" style={{ fontSize: "19px", lineHeight: 1.2, margin: "0 0 8px" }}>
                Don't see your exact role?
              </h3>
              <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0 }}>
                RedSwan is always seeking institutional real estate underwriters, engineers, and FINRA licensed capital
                markets specialists.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApplyRole(GENERAL_ROLE)}
              className="pill pill-light"
              style={{ height: "44px", padding: "0 24px", fontSize: "13px", fontWeight: 500, flexShrink: 0 }}
            >
              Submit general application
            </button>
          </div>
        </div>
      </section>

      <JobApplyModal role={applyRole} onClose={() => setApplyRole(null)} />
    </>
  );
}
