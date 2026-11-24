import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Syed Hamza Hasan | Next-Gen Game Vault",
  description: "Exclusive Pakistani Game Hub featuring GTA VI, Black Ops 2, Valorant, Rob Run and more in PKR.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased`}>
      <body className="min-h-full flex flex-col bg-[#080a0f] text-slate-100 selection:bg-rose-500 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-800/80 bg-[#06080d]/90 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
              <p className="text-sm text-slate-400">
                © 2026 <strong className="font-semibold text-slate-200">Syed Hamza Hasan</strong>. All Game Titles & Trademarks belong to their respective publishers.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
              <span className="text-emerald-400 font-mono">PKR Currency Mode (₨)</span>
              <span>•</span>
              <span className="text-rose-400">Next.js 16</span>
              <span>•</span>
              <span className="text-amber-400">Turbopack</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
