"use client";

export function Photo({ src, alt = "", placeholder = "Drop photo", className, fit = "cover", priority = false }) {
  let o = {
    position: "relative",
    width: "100%",
    height: "100%",
    minHeight: "100%",
    overflow: "hidden",
  };
  return src ? (
    <div className={className} style={o}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: fit,
          objectPosition: "center",
          display: "block",
        }}
      />
    </div>
  ) : (
    <div
      className={className}
      style={{
        ...o,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--rs-slate-100)",
        border: "1px dashed var(--rs-slate-300)",
        color: "var(--rs-slate-400)",
        fontFamily: "var(--font-sans)",
        fontSize: "12px",
        textAlign: "center",
        padding: "12px",
      }}
    >
      {placeholder}
    </div>
  );
}
