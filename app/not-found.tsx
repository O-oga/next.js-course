"use client";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-lg">The page you are looking for does not exist</p>
      <Link href="/" className="bg-gray-500 hover:bg-gray-600  text-white px-4 py-2 rounded-md duration-300 mt-4">Go back to home</Link>
    </div>
  );
}