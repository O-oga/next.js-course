import Modal from "@/app/shows/Modal";
import { Suspense } from "react";
import { getWatchlist } from "@/app/_lib/watchlist/watchlist-store";

export default async function ShowModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  

  return (
    <Modal>
      <Suspense
        fallback={
          <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Loading show…
          </p>
        }
      >
        <ShowDetail params={params} />
      </Suspense>
    </Modal>
  );
}


async function ShowDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if(id === "watchlist") {
        return <OpenWatchlistModal params={params} />
    }
    const res = await fetch(`https://api.tvmaze.com/shows/${id}`);
    const show = await res.json();
    console.log(show);
  return (
    <div className="pr-8">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        {show.name}
      </h2>
      {show.summary ? (
        <div
          className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400 [&_b]:font-semibold [&_b]:text-zinc-950 dark:[&_b]:text-zinc-50 [&_p+p]:mt-3"
          dangerouslySetInnerHTML={{ __html: show.summary }}
        />
      ) : (
        <p className="mt-4 text-sm text-zinc-500">No summary.</p>
      )}
    </div>
  );
}

async function OpenWatchlistModal({ params }: { params: Promise<{ id: string }> }) {
  const watchlist = await getWatchlist();

    return <div>
        {watchlist.length ? (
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
          )}
    </div>;
}