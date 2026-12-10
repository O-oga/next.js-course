import Link from "next/link";
import { Suspense } from "react";
import LikeButton from "../LikeButton";
import { Metadata } from "next";


type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string } | null;
};


export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`)
  if (!res.ok) {
    return {
      title: "TV Show not found",
      description: "The TV show you are looking for does not exist",
    };
  }
  const show: Show = await res.json();
  return {
    title: `${show.name}`,
    description: `View details of TV show ${show.name}`,
  };
}

export default function ShowDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
        <Link
          href="/shows"
          className="inline-flex h-10 w-fit items-center rounded-full border border-solid border-black/[.08] px-4 text-sm font-medium text-black transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:text-zinc-50 dark:hover:bg-[#1a1a1a]"
        >
          ← All shows
        </Link>
        <Suspense
          fallback={
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Loading show…
            </p>
          }
        >
          <ShowDetail params={params} />
        </Suspense>
      </main>
    </div>
  );
}

function FilmNotFound({ id }: { id: string }) {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">Error loading show {id}</p>
      </main>
    </div>
  );
}

async function ShowDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`)
  if (!res.ok) {
    return <FilmNotFound id={id} />;
  }
  const show: Show = await res.json();

  return (
    <article className="flex flex-col gap-6 sm:flex-row sm:items-start">
      {show.image ? (
        <img
          src={show.image.medium}
          alt={show.name}
          className="w-52 rounded-2xl border border-black/[.08] dark:border-white/[.145]"
        />
      ) : null}
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          {show.name}
        </h1>
        <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-5">
          <span>
          #{show.id}  
          </span>
          <LikeButton />
        </p>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {show.genres.join(", ") || "—"}
        </p>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Premiered {show.premiered ?? "—"} · Rating {show.rating.average ?? "—"}
        </p>
      </div>
    </article>
  );
}
