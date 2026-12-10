"use client";
export default function Error({ error, reset }: { error: Error, reset: () => void }) {
  console.error(error);
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Error</h1>
      <p className="text-lg">{error.message}</p>
      <button onClick={reset} className="bg-gray-500 hover:bg-gray-600  text-white px-4 py-2 rounded-md duration-300 mt-4">Retry</button>
    </div>
  );
}