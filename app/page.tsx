import Link from "next/link";
import { Suspense } from "react";
import RandomButton from "./RandomButton";

const paths = [
  {
    href: "/shows",
    title: "Search",
    text: "Look up a title or browse the opening page of the catalog.",
  },
  {
    href: "/shows",
    title: "Details",
    text: "Open a show for genres, premiere date, and rating.",
  },
  {
    href: "/shows/watchlist",
    title: "Watchlist",
    text: "Keep the names you want to come back to.",
  },
];

type Show = { id: number; name: string; image: { medium: string } | null };

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-14 px-6 py-12">
        <section className="overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="px-8 py-10 sm:px-12">
            <p className="text-sm font-medium tracking-[0.18em] text-highlight uppercase">
              TV Explorer
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
              Find the next show worth your evening.
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-8 text-muted">
              Search the catalog, open a title for genres and ratings, and save what you want to watch.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/shows"
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors duration-300 hover:bg-highlight hover:text-[#FFF3B0]"
              >
                Browse shows
              </Link>
              <RandomButton className="px-5 py-2.5" />
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {paths.map((path, index) => (
            <Link
              key={path.title}
              href={path.href}
              className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-highlight"
            >
              <span className="font-mono text-sm text-accent">0{index + 1}</span>
              <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                {path.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">{path.text}</p>
            </Link>
          ))}
        </section>

        <section>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Now in the catalog
            </h2>
            <Link href="/shows" className="text-sm font-medium text-highlight">
              See all
            </Link>
          </div>
          <Suspense
            fallback={
              <p className="mt-6 text-lg leading-8 text-muted">Loading shows…</p>
            }
          >
            <FeaturedShows />
          </Suspense>
        </section>
      </main>
    </div>
  );
}

async function FeaturedShows() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows = ((await res.json()) as Show[]).slice(0, 6);

  return (
    <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
      {shows.map((show) => (
        <li key={show.id}>
          <Link
            href={`/shows/${show.id}`}
            className="block overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-highlight"
          >
            {show.image ? (
              <img
                src={show.image.medium}
                alt=""
                className="aspect-[2/3] w-full object-cover"
              />
            ) : (
              <div className="aspect-[2/3] w-full bg-background" />
            )}
            <span className="block px-2 py-2 text-xs font-medium text-foreground">
              {show.name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
