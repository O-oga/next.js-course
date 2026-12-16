"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  children,
  variant = "text",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "text" | "pill";
}) {
  const pathname = usePathname();
  const active = pathname === href;
  const className =
    variant === "pill"
      ? active
        ? "rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground"
        : "rounded-full px-3 py-1 text-sm font-medium text-muted transition-colors hover:text-foreground"
      : active
        ? "text-sm font-medium tracking-tight text-highlight duration-300"
        : "text-sm font-medium tracking-tight text-muted duration-300 hover:text-highlight";

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
