"use client";

import { Photo } from "@/components/ui/Photo";
import { STATUS_LABELS, badgeStyle, structureColor, structureLabel } from "@/lib/offerings";
import { Button } from "@/components/ui/Button";

export function OfferingCard({ asset, onOpen }) {
  return (
    <article
      className="offer-card"
      style={{
        background: "var(--rs-white)",
        border: "1px solid var(--rs-slate-200)",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "pointer",
      }}
      onClick={onOpen}
    >
      <div>
        <div
          style={{
            position: "relative",
            aspectRatio: "16/9",
            overflow: "hidden",
            background: "var(--rs-slate-100)",
          }}
        >
          <div
            className="card-media"
            style={{
              width: "100%",
              height: "100%",
            }}
          >
            <Photo src={asset.src} alt={asset.title} placeholder="Drop photo" />
          </div>
          <div
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              zIndex: 2,
              pointerEvents: "none",
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
              maxWidth: "calc(100% - 24px)",
            }}
          >
            <span
              className="rs-mono"
              style={{
                ...badgeStyle("rgba(255,255,255,.95)"),
                color: "var(--rs-ink)",
                border: "1px solid var(--rs-slate-200)",
              }}
            >
              {asset.assetClass}
            </span>
            <span className="rs-mono" style={badgeStyle(structureColor(asset.structure))}>
              {structureLabel(asset.structure)}
            </span>
          </div>
          {asset.status !== "active" && (
            <span
              className="rs-mono"
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                zIndex: 2,
                pointerEvents: "none",
                ...badgeStyle("rgba(15,23,42,.9)"),
              }}
            >
              {STATUS_LABELS[asset.status]}
            </span>
          )}
        </div>
        <div
          style={{
            padding: "24px",
          }}
        >
          <div
            className="rs-mono"
            style={{
              fontSize: "10.5px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--rs-slate-500)",
              marginBottom: "6px",
            }}
          >
            {asset.location}
          </div>
          <h3
            className="serif"
            style={{
              fontSize: "23px",
              lineHeight: 1.2,
              minHeight: "56px",
              color: "var(--rs-ink)",
              margin: "0 0 10px",
            }}
          >
            {asset.title}
          </h3>
          <p
            style={{
              fontSize: "13px",
              lineHeight: 1.55,
              color: "var(--rs-slate-500)",
              margin: 0,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {asset.description}
          </p>
        </div>
      </div>
      <div
        style={{
          padding: "16px 24px",
          background: "var(--rs-paper)",
          borderTop: "1px solid var(--rs-slate-200)",
        }}
      >
        <Button
          variant="light"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          style={{
            width: "100%",
            height: "42px",
            fontSize: "12.5px",
            fontWeight: 600,
          }}
        >
          View property
        </Button>
      </div>
    </article>
  );
}
