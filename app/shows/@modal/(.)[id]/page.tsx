import Modal from "@/app/shows/Modal";
import { Suspense } from "react";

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