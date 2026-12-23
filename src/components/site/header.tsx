"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { cn } from "@/lib/utils";

// The name on the left, three text links on the right. It wraps on a phone
// and never collapses into a menu button.
export function Header() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const nav = siteConfig.nav.filter((item) => !item.hidden);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="mx-auto w-full max-w-container px-6">
      <header className="flex flex-wrap items-baseline justify-between gap-3 py-7">
        <Link href="/" className="text-[17px] font-semibold hover:text-primary">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-baseline gap-x-[22px] gap-y-2 text-[15px]">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "hover:text-primary",
                  active && "underline decoration-primary decoration-[1.5px] underline-offset-4"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
      </header>
    </div>
  );
}
