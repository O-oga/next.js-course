import { Suspense } from "react";
import NavLink from "../_components/NavLInk";
import Search from "./Search";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "TV Shows",
  description: "Search for your favorite TV shows",
};

export default function ShowsLayout({ 
  children,
  modal,
}: { 
  children: React.ReactNode, 
  modal: React.ReactNode 
}) {

  return (
    <section>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-3 px-6 pt-8 sm:flex-row sm:items-center">
        <Suspense>
          <nav className="flex rounded-full border border-line bg-surface p-1">
            <NavLink href="/shows" variant="pill">All</NavLink>
            {/* <NavLink href="/shows/watchlist" variant="pill">Watchlist</NavLink> */}
          </nav>
          <Search />
        </Suspense>
      </div>
      {children}
      {modal}
    </section>
  );
}