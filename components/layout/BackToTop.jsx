"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Floating "Top" button, mounted once in the root layout so it is on every page.
// It appears once the page's hero has scrolled fully under the sticky header.
//
// Hero detection, in order:
//   1. An element marked `data-hero` (PageHero and each page's own hero section carry it).
//   2. Pages without a hero block (contact, legal, 404): the block holding the page's <h1>.
//   3. No <h1> either: one viewport height of scroll.

function findHero() {
  const root = document.getElementById("root") || document.body;
  const marked = root.querySelector("[data-hero]");
  if (marked) return marked;
  const heading = root.querySelector("h1");
  return heading ? heading.parentElement : null;
}

function isPastHero() {
  const hero = findHero();
  if (!hero) return window.scrollY > window.innerHeight;
  // The sticky header covers the top of the viewport, so the hero counts as passed
  // once its bottom edge has gone under the header rather than off the screen.
  const header = document.querySelector("nav");
  const headerBottom = header ? Math.max(header.getBoundingClientRect().bottom, 0) : 0;
  return hero.getBoundingClientRect().bottom <= headerBottom;
}

function ArrowUpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-arrow-up"
      aria-hidden="true"
    >
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </svg>
  );
}

export function BackToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(isPastHero());
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Re-evaluate on every route change: each page has a different hero.
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <button
      type="button"
      className={`back-to-top pill pill-dark${visible ? " is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUpIcon />
      Top
    </button>
  );
}
