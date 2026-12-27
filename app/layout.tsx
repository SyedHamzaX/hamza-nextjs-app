import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Syed Hamza Hasan | Inventory Management System",
  description:
    "Inventory Management System built with Next.js, Prisma, PostgreSQL (Neon), and Tailwind CSS.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (stored !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#f7f7f5] text-slate-900 antialiased dark:bg-[#0b0f17] dark:text-slate-100">
        <Navbar />
        <main className="min-h-[calc(100vh-9rem)]">{children}</main>
        <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
            <p>
              © 2026{" "}
              <span className="font-medium text-slate-700 dark:text-slate-200">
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
