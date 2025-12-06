import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { MainLayout } from '@/components/layout/main-layout';
import { ProgressProvider } from '@/contexts/progress-context';
import { syllabus } from '@/lib/syllabus';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export const metadata: Metadata = {
  title: 'Julius',
  description: 'Your AI partner for mastering calculus for machine learning.',
};

const totalTopics = syllabus.flatMap(unit => unit.topics).length;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">
        <FirebaseClientProvider>
          <ProgressProvider totalTopics={totalTopics}>
            <MainLayout>
              {children}
            </MainLayout>
          </ProgressProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
