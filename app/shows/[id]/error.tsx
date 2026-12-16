"use client";
import Link from "next/link";

export default function ShowNotFound({ error }: { error: Error }) {
    const id = error.message.match(/id (\S+)/)?.[1] ?? "";

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/e/e6/The_Skeleton_Dance_animation.gif"
        alt="Dancing skeletons"
        width={320}
        height={196}
        className="mb-4"
      />
      <h1 className="text-4xl font-bold">Show {id} not found</h1>
      <p className="text-lg">The show you are looking for does not exist</p>
      <Link href="/shows" className="mt-4 rounded-full bg-accent px-4 py-2 text-accent-foreground duration-300 hover:bg-highlight hover:text-[#FFF3B0]">Go back to shows</Link>
    </div>
  );
}