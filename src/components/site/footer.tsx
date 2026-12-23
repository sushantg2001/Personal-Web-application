import Link from "next/link";
import { siteConfig } from "@/config/site";

// Text links only: no icons, no copyright line.
export function Footer() {
  const socials = siteConfig.socials.filter((s) => !s.hidden);

  return (
    <div className="mx-auto w-full max-w-container px-6">
      <footer className="flex flex-wrap gap-x-5 gap-y-2 py-8 text-[15px]">
        {socials.map(({ label, href }) =>
          href.startsWith("/") ? (
            <Link key={label} href={href} className="link">
              {label}
            </Link>
          ) : (
            <a
              key={label}
              href={href}
              className="link"
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {label}
            </a>
          )
        )}
      </footer>
    </div>
  );
}
