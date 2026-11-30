export const SEO = {
  siteName: "RedSwan Digital Real Estate",
  defaultImage: "/assets/og-default.jpg",
  twitterSite: "@RedSwanDigital",
  pages: [
    {
      path: "/",
      title: "RedSwan Digital Real Estate | Institutional Real Estate on Digital Rails",
      description:
        "RedSwan connects commercial real estate sponsors raising capital with accredited investors seeking institutional-grade, tokenized real estate on regulated digital rails.",
    },
    {
      path: "/investments",
      title: "Investments | RedSwan Digital Real Estate",
      description:
        "Browse institutional commercial real estate offerings available as compliant digital share units to accredited investors.",
    },
    {
      path: "/ecosystem",
      title: "Ecosystem | RedSwan Digital Real Estate",
      description:
        "The custody, compliance, blockchain and capital markets partners behind RedSwan's regulated digital real estate infrastructure.",
    },
    {
      path: "/submit-property",
      title: "Submit a Property | RedSwan Digital Real Estate",
      description:
        "Sponsors: submit a commercial property or portfolio for tokenization and access capital channels built on regulated digital issuance.",
    },
    {
      path: "/contact",
      title: "Contact | RedSwan Digital Real Estate",
      description:
        "Talk to the RedSwan capital markets team about investing, property tokenization, partnerships or media inquiries.",
    },
    {
      path: "/schedule-call",
      title: "Schedule an Investor Call | RedSwan Digital Real Estate",
      description: "Book a call with the RedSwan team to discuss institutional digital real estate offerings.",
    },
    {
      path: "/privacy",
      title: "Privacy Policy | RedSwan Digital Real Estate",
      description: "How RedSwan PC, Inc. collects, uses, discloses and protects personal information.",
    },
    {
      path: "/terms",
      title: "Terms of Service | RedSwan Digital Real Estate",
      description: "Terms governing use of the RedSwan Digital Real Estate website and platform.",
    },
    {
      path: "/about",
      title: "About RedSwan | Firm and Regulatory Overview",
      description:
        "RedSwan bridges institutional commercial real estate with compliant capital markets through an SEC-registered adviser and FINRA member broker-dealer.",
    },
    {
      path: "/about/why-tokenization",
      title: "Why Tokenization | RedSwan Digital Real Estate",
      description:
        "How tokenization modernizes commercial real estate: faster capital formation, live cap tables and secondary market transfer flexibility.",
    },
    {
      path: "/about/value-proposition",
      title: "Value Proposition | RedSwan Digital Real Estate",
      description:
        "One rail for both sides of the table: what RedSwan delivers to real estate sponsors and to accredited investors.",
    },
    {
      path: "/about/leadership",
      title: "Leadership | RedSwan Digital Real Estate",
      description:
        "Meet the institutional capital markets and real estate leadership team and advisory board behind RedSwan.",
    },
    {
      path: "/about/careers",
      title: "Careers | RedSwan Digital Real Estate",
      description: "Join RedSwan and help build the infrastructure of regulated digital real estate.",
    },
    {
      path: "/about/news",
      title: "News | RedSwan Digital Real Estate",
      description: "Press coverage, articles and insights on RedSwan and tokenized commercial real estate.",
    },
    {
      path: "/about/announcements",
      title: "Announcements | RedSwan Digital Real Estate",
      description: "Company announcements from RedSwan Digital Real Estate.",
    },
  ],
  notFound: {
    title: "Page Not Found | RedSwan Digital Real Estate",
    description: "The page you are looking for does not exist or has moved.",
  },
};

export const NOT_FOUND_SEO = {
  ...SEO.notFound,
  noindex: true,
};

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://redswan.io").replace(/\/$/, "");

/** Builds Next.js metadata with the same tags the original site writes into <head>. */
export function buildMetadata({ title, description, path, image, type = "website", noindex = false }) {
  const img = image || SEO.defaultImage;
  const meta = {
    title: { absolute: title },
    description,
    openGraph: {
      siteName: SEO.siteName,
      type,
      title,
      description,
      images: [{ url: img, ...(img === SEO.defaultImage ? { width: 1200, height: 630 } : {}) }],
      ...(path ? { url: path } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: SEO.twitterSite,
      title,
      description,
      images: [img],
    },
  };
  if (path) meta.alternates = { canonical: path };
  if (noindex) meta.robots = { index: false, follow: false };
  return meta;
}

export function pageMetadata(path) {
  const page = SEO.pages.find((p) => p.path === path);
  return buildMetadata(page ? { ...page, path } : { ...NOT_FOUND_SEO });
}
