import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/songs', destination: '/music/songs', permanent: true },
      { source: '/movies', destination: '/music/movies', permanent: true },
      { source: '/genre/:slug', destination: '/music/genre/:slug', permanent: true },
      { source: '/liked', destination: '/music/liked', permanent: true },
      { source: '/about-us', destination: '/music/about-us', permanent: true },
      { source: '/free-plan-exclusive', destination: '/music/free-plan-exclusive', permanent: true },
    ];
  },
  outputFileTracingIncludes: {
    '/**/*': ['./content/**/*', './public/music/**/*'],
  },
  // Only uploaded covers go through the image optimizer. Covers on other hosts use a plain <img>.
  images: {
    localPatterns: [{ pathname: '/music/**', search: '' }],
    remotePatterns: [],
    minimumCacheTTL: 60 * 60 * 24 * 31, // uploads get a new file name each time
  }
};

export default nextConfig;
