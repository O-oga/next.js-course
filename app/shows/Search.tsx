"use client";
import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";
  return (
    <input className="border border-black/[.08] dark:border-white/[.145] rounded-md p-2 bg-white dark:bg-black border-solid focus:outline-none focus:ring-2 focus:ring-blue-500 duration-300 max-w-md m-2"
      defaultValue={q}
      onChange={(e) => router.push(`/shows?q=${e.target.value}`)}
      placeholder="Search…"
    />
  );
}