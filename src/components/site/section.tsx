import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  /** Optional link shown at the right of the label, e.g. the full list. */
  link?: { label: string; href: string };
}

// A homepage section: an upper-case mono label, never numbered, then content.
export function Section({ title, link, className, children, ...props }: SectionProps) {
  const headingId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;

  return (
    <section aria-labelledby={headingId} className={cn("flex flex-col", className)} {...props}>
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="label">
          {title}
        </h2>
        {link && (
          <Link href={link.href} className="link text-[15px]">
            {link.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
