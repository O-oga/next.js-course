import Modal from "@/app/shows/Modal";
import { Suspense } from "react";
import { getWatchlist } from "@/app/_lib/watchlist/watchlist-store";
import { auth } from "@/app/_lib/auth/server";
import { redirect } from "next/navigation";

export default async function ShowModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  

  return (
    <Modal>
      <Suspense
        fallback={
          <p className="py-8 text-center text-sm text-muted">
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
    // if(id === "watchlist") {
    //     return <OpenWatchlistModal params={params} />
    // }
    const res = await fetch(`https://api.tvmaze.com/shows/${id}`);
    const show = await res.json();
    console.log(show);
  return (
    <div className="pr-8">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {show.name}
      </h2>
      {show.summary ? (
        <div
          className="mt-4 text-sm leading-6 text-muted [&_b]:font-semibold [&_b]:text-foreground [&_p+p]:mt-3"
          dangerouslySetInnerHTML={{ __html: show.summary }}
        />
      ) : (
        <p className="mt-4 text-sm text-muted">No summary.</p>
      )}
    </div>
  );
}

// async function OpenWatchlistModal({ params }: { params: Promise<{ id: string }> }) {
//   const { data: session } = await auth.getSession();
//   if (!session?.user) {
//     redirect("/auth/sign-in");
//   }

//   const watchlist = await getWatchlist();

//     return <div>
//         {watchlist.length ? (
//             watchlist.map((show: string) => (
//               <li
//                 key={show}
//                 className="rounded-2xl border border-solid border-line bg-background px-3 py-3 text-sm font-medium text-foreground"
//               >
//                 {show}
//               </li>
//             ))
//           ) : (
//             <li className="text-lg leading-8 text-muted">
//               No shows in watchlist
//             </li>
//           )}
//     </div>;
// }