import './globals.css';
import { ReactNode } from 'react';
import Link from 'next/link';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AuthButton } from '@/components/AuthButton';

export const metadata = {
  title: 'AI Reels Maker',
  description: 'Generate viral short videos with AI',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/5 border-b border-white/10">
              <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple shadow-glow" />
                  <span className="font-semibold tracking-tight">AI Reels Maker</span>
                </Link>
                <nav className="flex items-center gap-2">
                  <Link href="/dashboard" className="btn-secondary">Dashboard</Link>
                  <Link href="/pricing" className="btn-secondary">Pricing</Link>
                  <AuthButton />
                  <ThemeToggle />
                </nav>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-white/10 py-8 text-center text-sm text-white/60">
              <div className="container mx-auto px-4">? {new Date().getFullYear()} AI Reels Maker</div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
