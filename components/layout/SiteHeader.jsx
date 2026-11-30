"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";

function LucideIcon({ name, size = 24, children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`lucide lucide-${name}`}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function MenuIcon({ size }) {
  return (
    <LucideIcon name="menu" size={size}>
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </LucideIcon>
  );
}

function CloseIcon({ size }) {
  return (
    <LucideIcon name="x" size={size}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </LucideIcon>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--rs-slate-200)",
        height: "var(--nav-h)",
      }}
    >
      <div
        className="content-wrap"
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "32px",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/redswan-lockup.png"
            alt="RedSwan"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="site-nav-logo"
            style={{
              height: "64px",
              width: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </Link>
        <div
          className="nav-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={`navlink${link.match(pathname) ? " active" : ""}`}>
              {link.label}
            </Link>
          ))}
        </div>
        {/* Reserves the space the original "Log in / Sign up" group occupied so the nav links keep their position. */}
        <div className="nav-desktop" aria-hidden="true" style={{ width: "181px", flexShrink: 0 }} />
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
          style={{
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            border: "1px solid var(--rs-slate-200)",
            borderRadius: "8px",
            background: "var(--rs-white)",
            cursor: "pointer",
          }}
        >
          {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid var(--rs-slate-200)",
            background: "var(--rs-white)",
            padding: "16px var(--gutter) 20px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxHeight: "calc(100dvh - var(--nav-h))",
            overflowY: "auto",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="navlink"
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: "15px",
                padding: "4px 0",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
