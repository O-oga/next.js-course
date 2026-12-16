import { getWatchlist } from "../../_lib/watchlist/watchlist-store";
import { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "../../_lib/auth/server";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Watchlist",
  description: "Your watchlist of TV shows",
};

export default async function WatchlistPage() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-6 pb-10">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-foreground">
          Watchlist
        </h1>
        <ul className="mt-8 flex flex-col gap-4">
          <Suspense fallback={<p className="text-lg leading-8 text-muted">Loading watchlist...</p>}>
            <WatchlistContent />
          </Suspense>
        </ul>
      </main>
    </div>
  );
}

async function WatchlistContent() {
  const { data: session } = await auth.getSession();

  if (!session?.user) {
    redirect("/auth/sign-in");
  }
  
  const watchlist = await getWatchlist();

  return (
    watchlist.length ? (
      watchlist.map((show: string) => (
        <li
          key={show}
          className="rounded-2xl border border-solid border-line bg-surface px-3 py-3 text-sm font-medium text-foreground"
        >
          {show}
        </li>
      ))
    ) : (
      <li className="text-lg leading-8 text-muted">
        No shows in watchlist
      </li>
    ))
}
