/** @type {import('next').NextConfig} */
// Vercel-native config (server runtime + image optimization).
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "image.tmdb.org" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
    ],
  },
  // The blog list is public/blog/index.html (every article, newest first; the SEO Program adds new ones on top).
  async rewrites() {
    return { beforeFiles: [
      { source: '/blog', destination: '/blog/index.html' },
      { source: '/blog/', destination: '/blog/index.html' },
    ] };
  },
  async headers() {
    return [
      { source: "/(.*)", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ] },
    ];
  },
};
export default nextConfig;
