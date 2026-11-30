"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ABOUT_TABS } from "@/lib/site";

export function AboutTabs() {
  const pathname = usePathname();
  return (
    <div
      style={{
        position: "sticky",
        top: "var(--nav-h)",
        zIndex: 45,
        background: "rgba(255,255,255,.95)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--rs-slate-200)",
      }}
    >
      <div
        className="content-wrap scroll-row"
        style={{
          padding: "9px 48px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {ABOUT_TABS.map((t) => {
          let n =
            t.href === "/about/news"
              ? pathname === "/about/news" || pathname.startsWith("/about/news/")
              : t.href === "/about/careers"
                ? pathname === "/about/careers" || pathname.startsWith("/about/careers/")
                : pathname === t.href;
          return (
            <Link key={t.id} href={t.href} className={`sub-tab${n ? " active" : ""}`}>
              {t.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
