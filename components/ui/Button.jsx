"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";

export const PILL_VARIANTS = {
  dark: "pill-dark",
  light: "pill-light",
  hair: "pill-hair",
  red: "pill-red",
  ghost: "pill-ghost",
};

export function Button(e) {
  let { variant = "dark", className, style, children, disabled } = e,
    o = cn("pill", PILL_VARIANTS[variant], className);
  if ("href" in e && e.href) {
    let { href, external, ...a } = e;
    return external || href.startsWith("http") || href.startsWith("mailto:") ? (
      <a
        href={href}
        className={o}
        style={style}
        {...(external
          ? {
              target: "_blank",
              rel: "noopener noreferrer",
            }
          : {})}
        {...a}
      >
        {children}
      </a>
    ) : (
      <Link href={href} className={o} style={style} {...a}>
        {children}
      </Link>
    );
  }
  let { type = "button", ...c } = e;
  return (
    <button type={type} className={o} style={style} disabled={disabled} {...c}>
      {children}
    </button>
  );
}
