import "./globals.css";
import { BackToTop } from "@/components/layout/BackToTop";
import { NoticeBanner } from "@/components/layout/NoticeBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getNotice } from "@/lib/api";
import { SITE_URL, pageMetadata } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata("/"),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon.webp", type: "image/webp", sizes: "32x32" }],
    apple: "/pwa-192x192.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e1116",
};

export default function RootLayout({ children }) {
  const notice = getNotice();
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/assets/video/hero-downtown.jpg" fetchPriority="high" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div id="root">
          <div
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--rs-ink)",
              background: "var(--rs-white)",
              minHeight: "100vh",
            }}
          >
            <NoticeBanner notice={notice} />
            <SiteHeader />
            {children}
            <SiteFooter />
            <BackToTop />
          </div>
        </div>
      </body>
    </html>
  );
}
