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
    <section >
      <div className="flex flex-row justify-between items-center w-full">
        <Suspense>
          <nav className="flex gap-4 mb-4 text-lg font-bold justify-start mt-4 ml-10 duration-300 w-fit">
            <NavLink href="/shows">All</NavLink>
            <NavLink href="/shows/watchlist">Watchlist</NavLink>
          </nav>
          <Search />
        </Suspense>
      </div>
      {children}
      {modal}
    </section>
  );
}