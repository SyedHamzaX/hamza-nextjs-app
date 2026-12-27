import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Syed Hamza Hasan | Inventory Management System",
  description:
    "Inventory Management System built with Next.js, Prisma, PostgreSQL (Neon), and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f7f7f5] text-slate-900 antialiased">
        <Navbar />
        <main className="min-h-[calc(100vh-9rem)]">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>
              © 2026{" "}
              <span className="font-medium text-slate-700">
                Syed Hamza Hasan
              </span>{" "}
              — Inventory Management System
            </p>
            <p>Next.js · Prisma · PostgreSQL · Tailwind CSS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
