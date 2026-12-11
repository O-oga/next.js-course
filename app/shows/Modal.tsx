"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") router.back();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <div
      role="presentation"
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Show details"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[min(85vh,40rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-black/[.08] bg-white p-6 shadow-2xl dark:border-white/[.145] dark:bg-zinc-950"
      >
        <button
          type="button"
          onClick={() => router.back()}
          className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/[.06] hover:text-zinc-950 dark:hover:bg-white/[.08] dark:hover:text-zinc-50"
          aria-label="Close"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
