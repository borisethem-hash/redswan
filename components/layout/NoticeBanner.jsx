import Link from "next/link";

export function NoticeBanner({ notice }) {
  return notice ? (
    <div
      style={{
        background: "var(--rs-ink)",
        minHeight: "36px",
        padding: "6px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderBottom: "1px solid var(--rs-slate-900)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontFamily: "var(--font-sans)",
          fontSize: "12.5px",
          color: "var(--rs-slate-300)",
          padding: "0 16px",
          textAlign: "center",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <span>{notice.title}</span>
        <Link
          href={`/about/news/${notice.slug}`}
          style={{
            color: "var(--rs-white)",
            fontWeight: 600,
            textDecoration: "underline",
            textUnderlineOffset: "3px",
          }}
        >
          Read notice
        </Link>
      </div>
    </div>
  ) : null;
}
