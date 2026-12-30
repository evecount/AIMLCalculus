import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PRODUCT_NAME, PRODUCT_SHORT_NAME, REFUND_COPY } from '@/lib/constants';
import './globals.css';

export const metadata: Metadata = {
  title: PRODUCT_NAME,
  description:
    'Build a deterministic calculus-for-ML study plan from 88 syllabus topics. Preview Week 1 free, then download the printable PDF and checklist for US$9.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="AIMLCalculus Study Plan" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap brand">
            <strong>{PRODUCT_SHORT_NAME}</strong>
            <span>Sell-once study plan · US$9 · no account</span>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>{REFUND_COPY}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
