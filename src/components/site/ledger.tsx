import Link from "next/link";
import type { Built, PostMeta } from "@/lib/blog";
import { formatDateISO } from "@/lib/blog";

// The signature: each row pairs a note with what was built using it.
// Columns wrap onto separate lines on a phone.

const DATE = "shrink-0 grow-0 basis-[110px]";
const LEARNED = "min-w-0 shrink grow basis-[340px]";
const BUILT = "min-w-0 shrink grow basis-[280px]";

export function BuiltWith({ built }: { built?: Built }) {
  if (!built) return <span className="text-muted-foreground">Not built on yet</span>;
  return (
    <span>
      <span aria-hidden="true" className="text-primary">
        →
      </span>{" "}
      {built.href ? (
        <a href={built.href} className="link">
          {built.text}
        </a>
      ) : (
        built.text
      )}
    </span>
  );
}

export function Ledger({ posts }: { posts: PostMeta[] }) {
  return (
    <div>
      <div
        aria-hidden="true"
        className="hidden flex-wrap gap-x-6 gap-y-1 pb-2.5 sm:flex font-mono text-[11px] uppercase leading-[1.4] tracking-[0.08em] text-muted-foreground"
      >
        <span className={DATE}>date</span>
        <span className={LEARNED}>learned</span>
        <span className={BUILT}>built with it</span>
      </div>
      <ul className="m-0 list-none p-0">
        {posts.map((post) => (
          <li key={post.slug} className="flex flex-wrap gap-x-6 gap-y-1.5 border-t py-4 last:border-b">
            <time
              dateTime={post.date}
              className={`${DATE} pt-[3px] font-mono text-[13px] text-muted-foreground`}
            >
              {formatDateISO(post.date)}
            </time>
            <span className={`${LEARNED} flex flex-col gap-[3px]`}>
              <Link href={post.href} className="text-[19px] font-medium leading-[1.35] hover:text-primary">
                {post.title}
              </Link>
              {post.description && (
                <span className="text-[15px] leading-[1.55] text-muted-foreground">
                  {post.description}
                </span>
              )}
            </span>
            <span className={`${BUILT} pt-0.5`}>
              <span className="sr-only">Built with it: </span>
              <BuiltWith built={post.built} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
