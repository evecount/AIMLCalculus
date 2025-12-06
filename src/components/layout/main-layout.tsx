'use client';
import { Header } from './header';
import { usePathname } from 'next/navigation';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-6 md:gap-8 mb-16 md:mb-0">
        {children}
      </main>
    </div>
  );
}
