import path from 'node:path';
import type { NextConfig } from 'next';

const packagedRoot = path.join(__dirname);

const nextConfig: NextConfig = {
  outputFileTracingRoot: packagedRoot,
  turbopack: {
    root: packagedRoot,
  },
  serverExternalPackages: ['@libsql/client', 'pdfkit', 'pg', 'stripe'],
  poweredByHeader: false,
};

export default nextConfig;
