"use client";

import { useEffect, useRef, useState } from "react";

// The live site tries to copy the video into the Cache API first, but its CDN rejects
// that CORS request, so in practice it always streams the MP4 URL directly. This does the
// same: the source is attached after hydration (as on the live site, where it is set from
// JS) and the browser streams it with range requests, so playback starts while it loads.
export function HeroVideo({ slides, activeIndex, paused = false }) {
  const videoRefs = useRef([]);
  const [loaded, setLoaded] = useState(() => new Set());
  useEffect(() => {
    setLoaded((prev) => {
      if (prev.has(activeIndex)) return prev;
      const next = new Set(prev);
      next.add(activeIndex);
      return next;
    });
  }, [activeIndex]);
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (paused || index !== activeIndex) {
        video.pause();
        return;
      }
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [activeIndex, paused, loaded]);
  return slides.map((slide, index) => {
    const active = index === activeIndex;
    const hasSource = loaded.has(index);
    return (
      <video
        key={slide.tab}
        ref={(el) => {
          videoRefs.current[index] = el;
        }}
        src={hasSource ? slide.video : undefined}
        poster={slide.poster}
        autoPlay={active && !paused && hasSource}
        muted={true}
        loop={true}
        playsInline={true}
        preload={hasSource ? "auto" : "none"}
        aria-hidden={!active}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          opacity: +!!active,
          transition: "opacity 700ms cubic-bezier(.2,.8,.2,1)",
        }}
      />
    );
  });
}

// Both hooks start from server-safe defaults and sync with the browser after hydration.
export function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}
