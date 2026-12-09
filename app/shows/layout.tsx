import NavLink from "../NavLInk";

export default function ShowsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav className="flex gap-2 mb-4 text-lg font-bold justify-center margim-top mt-4 duration-300">
        <NavLink href="/shows">All</NavLink> · <NavLink href="/shows/watchlist">Watchlist</NavLink>
      </nav>
      {children}
    </section>
  );
}