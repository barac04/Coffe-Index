import withSerwistInit from "@serwist/next";

// PWA: compile app/sw.ts -> public/sw.js and auto-register it. Disabled in dev
// so the service worker never caches during local development.
const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV !== "production",
  // `register: true` (default) injects the SW registration into the app.
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The app ships with bundled mock data and a lint config tuned for a demo;
  // we don't want stylistic lint rules to ever block a production build.
  eslint: { ignoreDuringBuilds: true },
};

export default withSerwist(nextConfig);
