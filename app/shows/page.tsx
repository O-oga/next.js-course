import Link from "next/link";
import { Suspense } from "react";
import { addToWatchlist } from "../_lib/watchlist/watchlist-store";
import { revalidatePath } from "next/cache";

type Show = { id: number; name: string; image: { medium: string } | null };

export const addToWatchlistHandler = async (showName: string) => {
  "use server";
  await addToWatchlist(showName);
  revalidatePath("/shows");
};

export default async function ShowsPage(
  { searchParams }: { searchParams: Promise<{ q: string }> }
) { 

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Shows
        </h1>
        <p className="mt-2 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Pick a show to see genres, premiere date, and rating.
        </p>
        <Suspense
          fallback={
            <p className="mt-8 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Loading shows…
            </p>
          }
        >
          <ShowsList searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

async function ShowsList({ searchParams }: { searchParams: Promise<{ q: string }> }) {

  const q = (await searchParams).q;

  let shows: Show[] = [];
  if (q) {
    const res = await fetch(`https://api.tvmaze.com/search/shows?q=${q}`);
    const data: { show: Show }[] = await res.json();
    shows = data.map((row) => row.show);
  }
  else {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    shows = ((await res.json()) as Show[]).slice(0, 24);
  }

  return (    
    <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {shows.slice(0, 24).map((show) => (
        <li key={show.id} className="flex flex-col rounded-2xl border border-solid border-black/[.08] overflow-hidden">
          <Link
            href={`/shows/${show.id}`}
            className="flex h-full flex-col overflow-hidden  bg-white transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:bg-black dark:hover:bg-[#1a1a1a]"
          >
            {show.image ? (
              <img
                src={show.image.medium}
                alt=""
                className="aspect-[2/3] w-full object-cover"
              />
            ) : (
              <div className="aspect-[2/3] w-full bg-zinc-100 dark:bg-zinc-900" />
            )}
            <span className="px-3 py-3 text-sm font-medium text-zinc-950 dark:text-zinc-50">
              {show.name}
            </span>
          </Link>
            <form action={addToWatchlistHandler.bind(null, show.name)}>
              <button type="submit" className="w-full bg-gray-700 text-white p-2 hover:bg-gray-800 duration-300">Add to Watchlist</button>
            </form>
        </li>
      ))}
    </ul>  
  );
}
