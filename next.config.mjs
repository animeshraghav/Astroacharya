/** @type {import('next').NextConfig} */
const nextConfig = {
  // The pre-launch template uses demo forms and sample contact details.
  async redirects() {
    return [
      { source: '/under-development', destination: '/contact', permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "tailwind.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
