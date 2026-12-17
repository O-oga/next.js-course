import Link from "next/link";
import { Suspense } from "react";
import RandomButton from "../RandomButton";
import NavLink from "./NavLInk";
import ThemeToggle from "./ThemeToggle";
import AuthStatus from "./AuthStatus";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-foreground"
          >
            My TV Explorer
          </Link>
          <Suspense>
            <nav className="flex items-center gap-4">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/shows">Shows</NavLink>
              <NavLink href="/watchlist">Watchlist</NavLink>
            </nav>
          </Suspense>
        </div>
        <div className="flex items-center gap-2">
          <RandomButton />
          <ThemeToggle />
          <Suspense>
            <AuthStatus />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
