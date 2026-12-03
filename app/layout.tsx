import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { InventoryProvider } from "@/context/InventoryContext";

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
    "Next.js and Tailwind CSS Inventory Management System with Dashboard, Products, and Categories.",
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
      <body className="min-h-full flex flex-col bg-[#0b0e14] text-slate-200 selection:bg-blue-600 selection:text-white">
        <InventoryProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-800/80 bg-[#090c11] py-5">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
              <p className="text-xs text-slate-500">
                © 2026{" "}
                <strong className="font-medium text-slate-300">
                  Syed Hamza Hasan
                </strong>{" "}
                — Inventory Management System
              </p>
              <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
                <span>Next.js</span>
                <span>•</span>
                <span>TypeScript</span>
                <span>•</span>
                <span>Tailwind CSS</span>
              </div>
            </div>
          </footer>
        </InventoryProvider>
      </body>
    </html>
  );
}
