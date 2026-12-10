import Image from "next/image";

export default function Home() {
  throw new Error("Test error");
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">Home</p>
      </main>
    </div>
  );
}
