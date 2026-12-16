import Link from "next/link";
import { Suspense } from "react";
import { addToWatchlist } from "../_lib/watchlist/watchlist-store";
import { revalidatePath } from "next/cache";
import { auth } from "../_lib/auth/server";
import { redirect } from "next/navigation";

type Show = { id: number; name: string; image: { medium: string } | null };

export const addToWatchlistHandler = async (showName: string) => {
  "use server";
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    redirect("/auth/sign-in");
  }
  await addToWatchlist(showName);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
};

export default async function ShowsPage(
  { searchParams }: { searchParams: Promise<{ q: string }> }
) { 

  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-8 pb-14">
        <p className="text-sm font-medium tracking-[0.18em] text-highlight uppercase">
          Catalog
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground">
          Shows
        </h1>
        <p className="mt-2 max-w-lg text-base leading-7 text-muted">
          Pick a show to see genres, premiere date, and rating.
        </p>
        <Suspense
          fallback={
            <p className="mt-8 text-lg leading-8 text-muted">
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

  const visible = shows.slice(0, 24);

  return (
    <div className="mt-8">
      <p className="text-sm text-muted">
        {q
          ? `${visible.length} result${visible.length === 1 ? "" : "s"} for “${q}”`
          : `${visible.length} shows`}
      </p>
      {visible.length === 0 ? (
        <p className="mt-8 text-lg leading-8 text-muted">No shows found.</p>
      ) : (
        <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((show) => (
            <li
              key={show.id}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <Link href={`/shows/${show.id}`} className="block">
                {show.image ? (
                  <img
                    src={show.image.medium}
                    alt=""
                    className="aspect-[2/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="aspect-[2/3] w-full bg-background" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#141312]/85 via-[#141312]/35 to-transparent px-3 pt-14 pb-3 text-sm font-medium text-[#FFF3B0]">
                  {show.name}
                </span>
              </Link>
              <form action={addToWatchlistHandler.bind(null, show.name)} className="absolute top-2.5 right-2.5">
                <button
                  type="submit"
                  className="rounded-full border border-line bg-surface/95 px-2.5 py-1 text-xs font-medium text-foreground shadow-sm transition-colors duration-300 hover:border-highlight hover:text-highlight"
                >
                  + Watchlist
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
