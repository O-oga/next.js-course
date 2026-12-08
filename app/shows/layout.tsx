import Link from "next/link";

export default function ShowsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav className="flex gap-2 mb-4 text-lg font-bold justify-center margim-top mt-4 duration-300">
        <Link href="/shows" className="hover:text-blue-500 duration-300">All</Link> · <Link href="/shows/watchlist" className="hover:text-blue-500 duration-300">Watchlist</Link>
      </nav>
      {children}
    </section>
  );
}