"use client";
import { useRouter } from "next/navigation";

export default function RandomButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  const go = () => {
    const id = Math.floor(Math.random() * 250) + 1;
    router.push(`/shows/${id}`);
  };
  return (
    <button
      type="button"
      onClick={go}
      className={`rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground transition-colors duration-300 hover:bg-highlight hover:text-[#FFF3B0] ${className}`}
    >
      Random show
    </button>
  );
}
