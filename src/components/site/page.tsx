import { cn } from "@/lib/utils";

interface PageProps {
  /** The page title, in the heading style. Omit on the homepage. */
  title?: string;
  /** One short paragraph under the title, in fog. */
  intro?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

// Every page: one column inside the container, sections 64px apart.
export function Page({ title, intro, className, children }: PageProps) {
  return (
    <main className={cn("mx-auto w-full max-w-container px-6 pb-24 pt-10", className)}>
      {title && (
        <header className="mb-16 flex max-w-statement flex-col gap-3">
          <h1 className="text-[28px] font-medium leading-[1.2] tracking-[-0.015em]">{title}</h1>
          {intro && <p className="text-lg leading-[1.7] text-muted-foreground">{intro}</p>}
        </header>
      )}
      {children && <div className="flex flex-col gap-16">{children}</div>}
    </main>
  );
}
