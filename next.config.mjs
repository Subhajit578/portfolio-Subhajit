/**
 * @license
 * Copyright (c) 2026 Subhajit Guchhait. All rights reserved.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 * Project: Portfolio
 * Author: Subhajit Guchhait (Subhajit578)
 */

const nextConfig = {
  /**
   * `next dev` and `next build` both write to the same output directory by
   * default, so running a build while the dev server is up wipes the CSS the
   * dev server is serving and every page renders unstyled until it restarts.
   * Giving dev its own directory makes that collision impossible. Production
   * output stays at `.next`, so deploys are unaffected.
   */
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: false,
};
export default nextConfig;
