"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { JobApplyModal } from "@/components/forms/JobApplyModal";
import {
  BENEFITS,
  CAREERS_FAQ,
  DEPARTMENTS,
  EEO_STATEMENT,
  HIRING_STEPS,
  JOBS,
  careerStats,
  countByDepartment,
  distinctValues,
  filterJobs,
  jobMetaParts,
  sortJobs,
} from "@/lib/careers";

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
const DEFAULT_FILTERS = { query: "", departmentId: "all", type: "all", workplace: "all", level: "all", sort: "newest" };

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
        alignItems: "center",
        gap: "6px 10px",
      }}
    >
      {jobMetaParts(job).map((part, i) => (
        <Fragment key={part}>
          {i > 0 && <span aria-hidden>·</span>}
          <span>{part}</span>
        </Fragment>
      ))}
    </div>
  );
}

function JobCard({ job, onApply }) {
  return (
    <div
      className="about-card pv-rise"
      style={{
        padding: "22px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "18px",
      }}
    >
      <div style={{ flex: "1 1 320px", minWidth: 0 }}>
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
      <div style={{ display: "flex", gap: "10px", flexShrink: 0, alignItems: "center" }}>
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

function FacetSelect({ label, value, onChange, options }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "160px", flex: "1 1 160px" }}>
      <span className="lab" style={{ marginBottom: 0 }}>
        {label}
      </span>
      <select
        className="fld"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ cursor: "pointer", appearance: "auto" }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CareersPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [applyRole, setApplyRole] = useState(null);

  const set = (patch) => setFilters((prev) => ({ ...prev, ...patch }));
  const reset = () => setFilters(DEFAULT_FILTERS);

  const counts = useMemo(() => countByDepartment(), []);
  const featured = useMemo(() => JOBS.filter((j) => j.featured), []);
  const stats = useMemo(() => careerStats(), []);

  const typeOptions = useMemo(
    () => [{ value: "all", label: "All types" }, ...distinctValues("type").map((v) => ({ value: v, label: v }))],
    [],
  );
  const workplaceOptions = useMemo(
    () => [{ value: "all", label: "All workplaces" }, ...distinctValues("workplace").map((v) => ({ value: v, label: v }))],
    [],
  );
  const levelOptions = useMemo(
    () => [{ value: "all", label: "All levels" }, ...distinctValues("level").map((v) => ({ value: v, label: v }))],
    [],
  );
  const sortOptions = [
    { value: "newest", label: "Newest first" },
    { value: "az", label: "Title A–Z" },
    { value: "za", label: "Title Z–A" },
  ];

  const results = useMemo(() => sortJobs(filterJobs(JOBS, filters), filters.sort), [filters]);

  const grouped = useMemo(
    () =>
      DEPARTMENTS.map((dept) => ({ dept, jobs: results.filter((j) => j.departmentId === dept.id) })).filter(
        (g) => g.jobs.length > 0,
      ),
    [results],
  );

  const isFiltering =
    filters.query.trim() !== "" ||
    filters.departmentId !== "all" ||
    filters.type !== "all" ||
    filters.workplace !== "all" ||
    filters.level !== "all";

  // Key the results region on the active filters so cards replay the site's pv-rise entrance on every change.
  const resultsKey = `${filters.query}|${filters.departmentId}|${filters.type}|${filters.workplace}|${filters.level}|${filters.sort}`;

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
            modernizing private capital markets. Blockchain engineering is at the core of what we build.
          </p>
        }
      />

      {/* Overview stats band */}
      <section style={{ background: "var(--rs-ink)", color: "#fff" }}>
        <div
          className="content-wrap"
          style={{
            padding: "28px 48px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "20px",
            textAlign: "center",
          }}
        >
          {[
            { k: stats.roles, v: stats.roles === 1 ? "Open role" : "Open roles" },
            { k: stats.departments, v: stats.departments === 1 ? "Department" : "Departments" },
            { k: stats.locations, v: stats.locations === 1 ? "Location" : "Locations" },
            { k: "2–3 wks", v: "Typical process" },
          ].map((s) => (
            <div key={s.v} className="pv-rise">
              <div className="serif" style={{ fontSize: "clamp(26px,3vw,34px)", lineHeight: 1 }}>
                {s.k}
              </div>
              <div
                className="rs-mono"
                style={{
                  fontSize: "10.5px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.6)",
                  marginTop: "8px",
                }}
              >
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--rs-white)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px 40px" }}>
          {/* Why build with us */}
          <div style={{ maxWidth: "640px", marginBottom: "28px" }}>
            <div className="eyebrow" style={{ marginBottom: "14px" }}>
              Why build with us
            </div>
            <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,34px)", lineHeight: 1.15, margin: "0 0 14px" }}>
              A rare chance to rebuild an asset class.
            </h2>
            <p style={{ fontSize: "14.5px", lineHeight: 1.7, color: "var(--rs-slate-500)", margin: 0 }}>
              RedSwan sits at the intersection of institutional commercial real estate, regulated capital markets and
              blockchain. The people who join us get to solve problems that don't have a playbook yet, and see their work
              reach real sponsors and accredited investors.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "20px",
            }}
          >
            {CULTURE_POINTS.map((c) => (
              <article key={c.title} className="about-card pv-rise" style={{ padding: "24px" }}>
                <h3 className="serif" style={{ fontSize: "19px", margin: "0 0 10px" }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0 }}>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & perks */}
      <section style={{ background: "var(--rs-paper)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px" }}>
          <div className="eyebrow" style={{ marginBottom: "14px" }}>
            Benefits & perks
          </div>
          <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,34px)", lineHeight: 1.15, margin: "0 0 28px" }}>
            How we take care of the team.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "18px",
            }}
          >
            {BENEFITS.map((b) => (
              <article key={b.title} className="about-card pv-rise" style={{ padding: "24px" }}>
                <h3 className="serif" style={{ fontSize: "17px", margin: "0 0 8px" }}>
                  {b.title}
                </h3>
                <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0 }}>{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles: featured + search + listing */}
      <section id="open-roles" style={{ background: "var(--rs-white)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px 40px" }}>
          <div className="eyebrow" style={{ marginBottom: "14px" }}>
            Open roles
          </div>
          <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,34px)", lineHeight: 1.15, margin: "0 0 28px" }}>
            Find where you fit.
          </h2>

          {/* Featured blockchain roles — hidden while searching/filtering */}
          {!isFiltering && featured.length > 0 && (
            <div style={{ marginBottom: "40px" }}>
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
                    className="about-card pv-rise"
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
                    <p style={{ fontSize: "13px", lineHeight: 1.6, color: "rgba(255,255,255,.72)", margin: "0 0 14px" }}>
                      {job.summary}
                    </p>
                    <span className="rs-mono" style={{ fontSize: "11px", color: "rgba(255,255,255,.85)", letterSpacing: "0.05em" }}>
                      {jobMetaParts(job).join(" · ")} →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Search toolbar — only useful when there is more than one role to narrow down */}
          {JOBS.length > 1 && (
            <div className="about-card" style={{ padding: "22px 24px", marginBottom: "28px" }}>
              {/* Keyword + sort */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "flex-end", marginBottom: "16px" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", flex: "1 1 280px", minWidth: 0 }}>
                  <span className="lab" style={{ marginBottom: 0 }}>
                    Search
                  </span>
                  <div style={{ position: "relative" }}>
                    <input
                      type="search"
                      className="search-input"
                      placeholder="Search roles, teams, skills, locations…"
                      value={filters.query}
                      onChange={(e) => set({ query: e.target.value })}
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
                </label>
                <FacetSelect label="Sort by" value={filters.sort} onChange={(v) => set({ sort: v })} options={sortOptions} />
              </div>

              {/* Facet selects */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "flex-end", marginBottom: "18px" }}>
                <FacetSelect label="Employment type" value={filters.type} onChange={(v) => set({ type: v })} options={typeOptions} />
                <FacetSelect label="Workplace" value={filters.workplace} onChange={(v) => set({ workplace: v })} options={workplaceOptions} />
                <FacetSelect label="Experience level" value={filters.level} onChange={(v) => set({ level: v })} options={levelOptions} />
              </div>

              {/* Department chips */}
              <span className="lab" style={{ marginBottom: "8px" }}>
                Department
              </span>
              <div className="scroll-row" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                <button
                  type="button"
                  className={`chip${filters.departmentId === "all" ? " active" : ""}`}
                  onClick={() => set({ departmentId: "all" })}
                >
                  All ({JOBS.length})
                </button>
                {DEPARTMENTS.filter((dept) => counts[dept.id]).map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    className={`chip${filters.departmentId === dept.id ? " active" : ""}`}
                    onClick={() => set({ departmentId: dept.id })}
                  >
                    {dept.label} ({counts[dept.id] || 0})
                  </button>
                ))}
              </div>

              {/* Result count + clear */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span className="rs-mono" style={{ fontSize: "12px", color: "var(--rs-slate-400)" }} aria-live="polite">
                  {results.length} {results.length === 1 ? "role" : "roles"} found
                </span>
                {isFiltering && (
                  <button
                    type="button"
                    onClick={reset}
                    className="pill pill-hair"
                    style={{ height: "34px", padding: "0 16px", fontSize: "12px", fontWeight: 500 }}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Grouped results */}
          <div key={resultsKey}>
            {grouped.length === 0 ? (
              <div className="about-card pv-rise" style={{ padding: "40px", textAlign: "center", color: "var(--rs-slate-500)" }}>
                <p style={{ margin: "0 0 6px", fontSize: "15px", color: "var(--rs-ink)" }}>No roles match your search.</p>
                <p style={{ margin: "0 0 18px", fontSize: "13px" }}>
                  Try a different term or clear the filters, or submit a general application below.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="pill pill-dark"
                  style={{ height: "40px", padding: "0 20px", fontSize: "12.5px", border: "none" }}
                >
                  Clear filters
                </button>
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
                    <h3 className="serif" style={{ fontSize: "22px", margin: 0 }}>
                      {dept.label}
                    </h3>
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
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section style={{ background: "var(--rs-paper)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px" }}>
          <div className="eyebrow" style={{ marginBottom: "14px" }}>
            Hiring process
          </div>
          <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,34px)", lineHeight: 1.15, margin: "0 0 28px" }}>
            What to expect after you apply.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "18px",
            }}
          >
            {HIRING_STEPS.map((s) => (
              <article key={s.step} className="about-card pv-rise" style={{ padding: "24px" }}>
                <div className="rs-mono" style={{ fontSize: "20px", color: "var(--rs-red)", marginBottom: "12px" }}>
                  {s.step}
                </div>
                <h3 className="serif" style={{ fontSize: "17px", margin: "0 0 8px" }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: "13px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0 }}>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "var(--rs-white)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px" }}>
          <div className="eyebrow" style={{ marginBottom: "14px" }}>
            Questions
          </div>
          <h2 className="serif" style={{ fontSize: "clamp(24px,3vw,34px)", lineHeight: 1.15, margin: "0 0 28px" }}>
            Frequently asked.
          </h2>
          <div style={{ maxWidth: "820px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {CAREERS_FAQ.map((item) => (
              <details key={item.q} className="about-card faq-item" style={{ padding: "18px 22px" }}>
                <summary
                  className="serif"
                  style={{
                    fontSize: "16px",
                    cursor: "pointer",
                    listStyle: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                  }}
                >
                  {item.q}
                  <span className="faq-mark rs-mono" aria-hidden style={{ color: "var(--rs-red)", fontSize: "18px", flexShrink: 0 }}>
                    +
                  </span>
                </summary>
                <p style={{ fontSize: "13.5px", lineHeight: 1.7, color: "var(--rs-slate-500)", margin: "12px 0 0" }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* General application + EEO */}
      <section style={{ background: "var(--rs-paper)" }}>
        <div className="content-wrap" style={{ padding: "56px 48px 72px" }}>
          <div
            className="pv-rise"
            style={{
              border: "1px dashed var(--rs-slate-300)",
              borderRadius: "16px",
              padding: "32px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              background: "var(--rs-white)",
              marginBottom: "28px",
            }}
          >
            <div style={{ maxWidth: "600px" }}>
              <h3 className="serif" style={{ fontSize: "19px", lineHeight: 1.2, margin: "0 0 8px" }}>
                Don't see your exact role?
              </h3>
              <p style={{ fontSize: "13.5px", lineHeight: 1.6, color: "var(--rs-slate-500)", margin: 0 }}>
                RedSwan is always seeking institutional real estate underwriters, engineers, and FINRA licensed capital
                markets specialists. Send us a general application and we'll reach out when a matching role opens.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setApplyRole(GENERAL_ROLE)}
              className="pill pill-dark"
              style={{ height: "48px", padding: "0 28px", fontSize: "13.5px", fontWeight: 500, flexShrink: 0, border: "none" }}
            >
              Submit general application
            </button>
          </div>
          <p style={{ fontSize: "12px", lineHeight: 1.7, color: "var(--rs-slate-400)", margin: 0, maxWidth: "80ch" }}>
            {EEO_STATEMENT}
          </p>
        </div>
      </section>

      <JobApplyModal role={applyRole} onClose={() => setApplyRole(null)} />
    </>
  );
}
