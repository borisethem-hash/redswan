export const DISCLAIMER =
  "Information is intended for accredited investors only and does not constitute an offer or solicitation of an offer to buy/sell securities. Securities are offered through RedSwan Markets, LLC, (“RedSwan Markets”) a registered broker-dealer and member FINRA/SIPC and a wholly owned subsidiary of RedSwan PC, Inc, an SEC Registered Investment Advisor. Investments involve risk, including principal loss, and, unless otherwise stated, are not guaranteed. Targeted returns are subject to change and are based on modeling performed by the sponsor. Be sure to first consult with a qualified financial adviser and/or tax professional before implementing any strategy discussed herein.";

export const FOOTER_COLUMNS = [
  {
    head: "Marketplace",
    links: [
      {
        label: "Browse portfolios",
        href: "/investments",
      },
      {
        label: "Why tokenization",
        href: "/about/why-tokenization",
      },
      {
        label: "Ecosystem partners",
        href: "/ecosystem",
      },
    ],
  },
  {
    head: "Sponsors and Contact",
    links: [
      {
        label: "Submit property",
        href: "/submit-property",
      },
      {
        label: "Value proposition",
        href: "/about/value-proposition",
      },
      {
        label: "Contact us",
        href: "/contact",
      },
    ],
  },
  {
    head: "Company and Legal",
    links: [
      {
        label: "About",
        href: "/about",
      },
      {
        label: "Leadership",
        href: "/about/leadership",
      },
      {
        label: "News",
        href: "/about/news",
      },
      {
        label: "Careers",
        href: "/about/careers",
      },
    ],
  },
];

export const NAV_LINKS = [
  {
    label: "Investments",
    href: "/investments",
    match: (e) => e.startsWith("/investments"),
  },
  {
    label: "About",
    href: "/about",
    match: (e) => e.startsWith("/about"),
  },
  {
    label: "Ecosystem",
    href: "/ecosystem",
    match: (e) => e === "/ecosystem",
  },
  {
    label: "Submit Property",
    href: "/submit-property",
    match: (e) => e === "/submit-property",
  },
];

export const ABOUT_TABS = [
  {
    id: "firm",
    label: "Firm & Regulatory",
    href: "/about",
  },
  {
    id: "why",
    label: "Why Tokenization",
    href: "/about/why-tokenization",
  },
  {
    id: "value",
    label: "Value Proposition",
    href: "/about/value-proposition",
  },
  {
    id: "leadership",
    label: "Leadership",
    href: "/about/leadership",
  },
  {
    id: "careers",
    label: "Careers",
    href: "/about/careers",
  },
  {
    id: "news",
    label: "News",
    href: "/about/news",
  },
  {
    id: "announcements",
    label: "Announcements",
    href: "/about/announcements",
  },
];
