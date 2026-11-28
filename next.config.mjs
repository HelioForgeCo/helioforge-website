// Fully static: `next build` writes the site to out/, which Caddy serves (see Caddyfile).
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
