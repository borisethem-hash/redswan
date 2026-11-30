"use client";

export function LegalLayout({ title, updated, children }) {
  return (
    <div
      style={{
        background: "var(--rs-paper)",
        minHeight: "60vh",
      }}
    >
      <div
        className="inset-m"
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "56px 24px 96px",
        }}
      >
        <div
          className="card-pad-m"
          style={{
            background: "#fff",
            border: "1px solid var(--rs-slate-200)",
            borderRadius: "20px",
            padding: "48px 56px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div
            style={{
              borderBottom: "1px solid var(--rs-slate-200)",
              paddingBottom: "24px",
              marginBottom: "8px",
            }}
          >
            <div
              className="eyebrow"
              style={{
                marginBottom: "14px",
              }}
            >
              Legal Documentation
            </div>
            <h1
              className="serif"
              style={{
                fontSize: "34px",
                lineHeight: 1.1,
                margin: "0 0 8px",
              }}
            >
              {title}
            </h1>
            <p
              className="rs-mono"
              style={{
                fontSize: "11.5px",
                color: "var(--rs-slate-500)",
                margin: 0,
              }}
            >
              {updated}
            </p>
          </div>
          <div className="doc">{children}</div>
        </div>
      </div>
    </div>
  );
}
