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
  title: "Syed Hamza Hasan | Inventory Management System",
  description:
    "A full-stack inventory management application built with Next.js, TypeScript, Tailwind CSS, Prisma ORM, and SQLite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0c14] text-slate-100">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-800/60 bg-[#080a0f] py-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-xs text-slate-500">
              © 2026{" "}
              <strong className="font-medium text-slate-400">
                Syed Hamza Hasan
              </strong>
              . Inventory Management System.
            </p>
            <div className="flex items-center gap-3 text-[11px] text-slate-600">
              <span>Next.js</span>
              <span>•</span>
              <span>Prisma ORM</span>
              <span>•</span>
              <span>SQLite</span>
              <span>•</span>
              <span>TypeScript</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
