"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <Link href={href} className={pathname === href ? "text-sm font-medium tracking-tight text-black dark:text-zinc-50 hover:text-blue-500 duration-300" : "text-sm font-medium tracking-tight text-zinc-600 dark:text-zinc-400 hover:text-blue-500 duration-300" }>
      {children}
    </Link>
  );
}