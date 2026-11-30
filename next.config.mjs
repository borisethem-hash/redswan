/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide the floating Next.js badge in `npm run dev` so the page looks like the live site.
  devIndicators: false,
  async redirects() {
    return [{ source: "/about/platform-news", destination: "/about/news", permanent: false }];
  },
};

export default nextConfig;
