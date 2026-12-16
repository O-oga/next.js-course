import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavLink from "./_components/NavLInk";
import "./globals.css";
import RandomButton from "./RandomButton";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Searcher",
  description: "Searcher is a tool to search for your favorite TV shows",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-black/[.08] bg-white dark:border-white/[.145] dark:bg-black">
          <div className="mx-auto flex start h-14 w-full max-w-5xl items-center px-6 gap-4">
            <Suspense>
              <NavLink
                href="/shows"
              >
                📺 My TV Explorer
              </NavLink>
              <RandomButton />
            </Suspense>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
