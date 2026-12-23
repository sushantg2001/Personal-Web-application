import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatDateISO } from "@/lib/blog";

// The plain dated list: a title and its ISO date, one post per row.
export function WritingList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {posts.map((post) => (
        <li key={post.slug} className="border-t last:border-b">
          <Link
            href={post.href}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 text-lg hover:text-primary"
          >
            <span>{post.title}</span>
            <time dateTime={post.date} className="font-mono text-[13px] text-muted-foreground">
              {formatDateISO(post.date)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
