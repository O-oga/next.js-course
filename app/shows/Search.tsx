"use client";
import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";
  return (
    <input className="w-full max-w-xs rounded-full border border-solid border-line bg-surface px-4 py-2 text-sm text-foreground duration-300 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
      defaultValue={q}
      onChange={(e) => router.push(`/shows?q=${e.target.value}`)}
      placeholder="Search…"
    />
  );
}