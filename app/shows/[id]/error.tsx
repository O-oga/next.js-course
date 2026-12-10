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
      <Link href="/shows" className="bg-gray-500 hover:bg-gray-600  text-white px-4 py-2 rounded-md duration-300 mt-4">Go back to shows</Link>
    </div>
  );
}