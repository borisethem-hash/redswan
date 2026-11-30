export function stripTags(e) {
  return e.replace(/<[^>]+>/g, "").trim();
}

export function stageToStatus(e) {
  let t = Number(e);
  return t === 1 ? "soon" : t === 6 ? "closed" : "active";
}

export function mapOffering(e) {
  let t = String((e.slug && String(e.slug).trim()) || e.id),
    n = (e.images ?? []).map((e) => String(e.url || "")).filter(Boolean),
    r = String(e.image || e.banner_image || n[0] || ""),
    i = stripTags(String(e.subtitle || e.description || "")),
    a =
      String(e.location || "").trim() ||
      [e.state, e.country]
        .map((e) => String(e || "").trim())
        .filter(Boolean)
        .join(", "),
    o = String(e.asset_class || e.type || e.asset_type || "Commercial"),
    s = String(e.asset_type || "multifamily").toLowerCase(),
    c = s === "hospitality" || s === "industrial" || s === "multifamily" || s === "fund" ? s : "multifamily",
    l = String(e.offering_category || "direct").toLowerCase();
  return {
    slot: t,
    slug: t,
    src: r,
    photoSrcs: n.slice(0, 3),
    structure: l === "fund" ? "fund" : "single",
    assetClass: o,
    type: c,
    status: stageToStatus(e.stage),
    geo: String(e.market || "us-east"),
    sponsor: String(e.sponsor_name || e.sponsor || ""),
    location: a,
    title: String(e.name || "Offering"),
    description: i,
    hold: String(e.hold_period || ""),
    categoryLabel: [o, e.tag]
      .map((e) => String(e || "").trim())
      .filter(Boolean)
      .join(" · "),
  };
}

export function shuffle(e) {
  let t = [...e];
  for (let e = t.length - 1; e > 0; --e) {
    let n = Math.floor(Math.random() * (e + 1));
    [t[e], t[n]] = [t[n], t[e]];
  }
  return t;
}

export const STATUS_LABELS = {
  active: "Active",
  soon: "Coming Soon",
  closed: "Closed",
};

export const FILTER_GROUPS = [
  {
    key: "type",
    label: "Asset class",
    options: [
      {
        id: "hospitality",
        label: "Hospitality",
      },
      {
        id: "industrial",
        label: "Industrial & Logistics",
      },
      {
        id: "multifamily",
        label: "Multifamily",
      },
    ],
  },
  {
    key: "status",
    label: "Status",
    options: [
      {
        id: "active",
        label: "Active",
      },
      {
        id: "soon",
        label: "Coming Soon",
      },
      {
        id: "closed",
        label: "Closed",
      },
    ],
  },
  {
    key: "geo",
    label: "Geography",
    options: [
      {
        id: "us-east",
        label: "US East",
      },
      {
        id: "us-west",
        label: "US West",
      },
      {
        id: "us-south",
        label: "US South",
      },
      {
        id: "latam",
        label: "International / LATAM",
      },
    ],
  },
];

export function structureLabel(e) {
  return e === "fund" ? "Tokenized Fund" : "Single Asset Equity";
}

export function structureColor(e) {
  return e === "fund" ? "var(--rs-red)" : "rgba(15,23,42,.9)";
}

export function badgeStyle(e) {
  return {
    background: e,
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "10.5px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "#fff",
  };
}

export function matchesFilters(e, t) {
  let n = t.q.trim().toLowerCase();
  return (
    (t.structure === "all" || e.structure === t.structure) &&
    (t.type === "all" || e.type === t.type) &&
    (t.status === "all" || e.status === t.status) &&
    (t.geo === "all" || e.geo === t.geo) &&
    (!n || `${e.title} ${e.sponsor} ${e.location} ${e.assetClass}`.toLowerCase().includes(n))
  );
}

export const MAX_PREVIEW_PHOTOS = 4;
