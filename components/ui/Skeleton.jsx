"use client";

export function Skeleton({ width = "100%", height = "12px", radius = "6px", style }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width,
        height,
        borderRadius: radius,
        background: "var(--rs-slate-100)",
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

export function LoadingRegion({ label = "Loading…", children, style }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" style={style}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function FeaturedOfferingsSkeleton() {
  return (
    <div
      className="animate-pulse"
      style={{
        background: "var(--rs-white)",
        border: "1px solid var(--rs-slate-200)",
        borderRadius: "12px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          aspectRatio: "16/10",
          borderRadius: "8px",
          background: "var(--rs-slate-100)",
          marginBottom: "18px",
        }}
      />
      <Skeleton
        width="70%"
        height="19px"
        style={{
          marginBottom: "10px",
        }}
      />
      <Skeleton
        width="100%"
        height="11px"
        style={{
          marginBottom: "6px",
        }}
      />
      <Skeleton
        width="80%"
        height="11px"
        style={{
          marginBottom: "18px",
        }}
      />
      {[0, 1, 2].map((e) => (
        <div
          key={e}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "11px 0",
            borderBottom: "1px solid var(--rs-slate-100)",
          }}
        >
          <Skeleton width="30%" height="11px" />
          <Skeleton width="35%" height="11px" />
        </div>
      ))}
      <Skeleton
        height="42px"
        radius="999px"
        style={{
          marginTop: "20px",
        }}
      />
    </div>
  );
}
