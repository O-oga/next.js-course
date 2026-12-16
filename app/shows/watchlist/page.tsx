import { getWatchlist } from "../../_lib/watchlist/watchlist-store";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Watchlist",
  description: "Your watchlist of TV shows",
};

export default async function WatchlistPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Watchlist
        </h1>
        <ul className="mt-8 flex flex-col gap-4">
          <Suspense fallback={<p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">Loading watchlist...</p>}>
            <WatchlistContent />
          </Suspense>
        </ul>
      </main>
    </div>
  );
}

async function WatchlistContent() {
  const watchlist = await getWatchlist();

  return (
    watchlist.length ? (
      watchlist.map((show: string) => (
        <li
          key={show}
          className="rounded-2xl border border-solid border-black/[.08] bg-white px-3 py-3 text-sm font-medium text-zinc-950 dark:border-white/[.145] dark:bg-black dark:text-zinc-50"
        >
          {show}
        </li>
      ))
    ) : (
      <li className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        No shows in watchlist
      </li>
    ))
}
