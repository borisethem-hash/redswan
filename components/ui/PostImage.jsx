"use client";

import { useState } from "react";
import { safeImageUrl } from "@/lib/blog-format";

export function PostImage({ src, alt = "", height, style, priority = false }) {
  let a = safeImageUrl(src),
    [o, s] = useState("");
  return !a || o === a ? null : (
    <div
      style={{
        position: "relative",
        height,
        overflow: "hidden",
        background: "var(--rs-slate-100)",
        ...style,
      }}
    >
      <img
        src={a}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => s(a)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
}
