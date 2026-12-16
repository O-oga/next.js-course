"use client";
export default function Error({ error, reset }: { error: Error, reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Error</h1>
      <p className="text-lg">{error.message}</p>
      <button onClick={reset} className="mt-4 rounded-full bg-accent px-4 py-2 text-accent-foreground duration-300 hover:bg-highlight hover:text-[#FFF3B0]">Retry</button>
    </div>
  );
}