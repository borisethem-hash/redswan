"use client";

import { Photo } from "@/components/ui/Photo";

export function PageHero({ variant, imageSrc, eyebrow, title, lede, imageHeight = 560, imageOpacity, children }) {
  return variant === "card-texture" ? (
    <section data-hero
      style={{
        background: "var(--rs-paper)",
      }}
    >
      <div
        className="content-wrap"
        style={{
          padding: "64px 48px 0",
        }}
      >
        <div
          className="card-pad-m"
          style={{
            position: "relative",
            background: "var(--rs-white)",
            border: "1px solid var(--rs-slate-200)",
            borderRadius: "28px",
            boxShadow: "var(--shadow-sm)",
            overflow: "hidden",
            padding: "48px",
            marginBottom: "32px",
          }}
        >
          <img
            src={imageSrc}
            alt=""
            aria-hidden={true}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.16,
              mixBlendMode: "luminosity",
              display: "block",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: "680px",
            }}
          >
            {eyebrow && (
              <div
                className="eyebrow"
                style={{
                  marginBottom: "18px",
                }}
              >
                {eyebrow}
              </div>
            )}
            <h1
              className="serif"
              style={{
                fontSize: "clamp(32px,4vw,50px)",
                lineHeight: 1.08,
                margin: "0 0 18px",
                maxWidth: "20ch",
              }}
            >
              {title}
            </h1>
            {lede}
          </div>
        </div>
        {children}
      </div>
    </section>
  ) : variant === "dark-photo" ? (
    <section data-hero
      style={{
        position: "relative",
        background: "var(--rs-ink)",
        minHeight: "340px",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
        color: "#fff",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: imageOpacity ?? 1,
        }}
      >
        <Photo src={imageSrc} alt="" placeholder="Hero image" priority={true} />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top,rgba(8,12,22,.88) 0%,rgba(8,12,22,.55) 38%,rgba(8,12,22,.15) 70%,rgba(8,12,22,.05) 100%)",
        }}
      />
      <div
        className="content-wrap"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "56px 48px",
          width: "100%",
        }}
      >
        {eyebrow && (
          <div
            className="eyebrow-dark"
            style={{
              marginBottom: "16px",
              color: "rgba(255,255,255,.7)",
            }}
          >
            {eyebrow}
          </div>
        )}
        <h1
          className="serif"
          style={{
            fontSize: "clamp(28px,3.6vw,44px)",
            lineHeight: 1.15,
            margin: "0 0 16px",
            maxWidth: "24ch",
          }}
        >
          {title}
        </h1>
        {lede}
      </div>
    </section>
  ) : (
    <section data-hero
      style={{
        position: "relative",
        background: "var(--rs-white)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: `${imageHeight}px`,
          overflow: "hidden",
        }}
      >
        <Photo src={imageSrc} alt="" placeholder="Hero image" priority={true} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right,#fff 0%,rgba(255,255,255,.97) 52%,rgba(255,255,255,.88) 68%,rgba(255,255,255,.45) 84%,rgba(255,255,255,.12) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top,#fff 0%,rgba(255,255,255,.78) 20%,rgba(255,255,255,.2) 46%,rgba(255,255,255,0) 66%)",
          }}
        />
      </div>
      <div
        className="content-wrap"
        style={{
          position: "relative",
          padding: "80px 48px 0",
        }}
      >
        <div
          style={{
            maxWidth: "680px",
            marginBottom: children ? "48px" : "88px",
            minHeight: "300px",
          }}
        >
          {eyebrow && (
            <div
              style={{
                fontSize: "10.5px",
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--rs-red)",
                marginBottom: "18px",
              }}
            >
              {eyebrow}
            </div>
          )}
          <h1
            className="serif"
            style={{
              fontSize: "clamp(32px,4vw,50px)",
              lineHeight: 1.08,
              margin: "0 0 20px",
              maxWidth: "22ch",
            }}
          >
            {title}
          </h1>
          {lede}
        </div>
        {children}
      </div>
    </section>
  );
}
