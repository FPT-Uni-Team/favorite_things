import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'My Favorites — sonhx',
  description: 'A personal collection of favorite tools, sites, libraries, and more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white min-h-screen antialiased`}>
        {/* Ambient gradients */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-700/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -right-40 w-80 h-80 bg-cyan-700/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 left-1/2 w-72 h-72 bg-indigo-700/10 rounded-full blur-3xl" />
        </div>

        <nav className="sticky top-0 z-40 border-b border-white/5 bg-gray-950/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
            <span className="text-xl">⭐</span>
            <span className="font-bold text-white tracking-tight">My Favorites</span>
            <span className="ml-auto text-xs text-gray-600">sonhx</span>
          </div>
        </nav>

        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
