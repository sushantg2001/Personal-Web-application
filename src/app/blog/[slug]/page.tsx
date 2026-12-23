import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllSlugs, getPost, formatDateISO } from "@/lib/blog";
import { PostBody } from "@/components/blog/PostBody";
import { BuiltWith } from "@/components/site/ledger";

// Next.js 15: params is a Promise
interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: [...post.tags],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-container px-6 pb-24 pt-10">
      <Link href="/blog" className="link text-[15px]">
        All writing
      </Link>

      <header className="mt-10 flex max-w-statement flex-col gap-3">
        <p className="font-mono text-[13px] text-muted-foreground">
          <time dateTime={post.date}>{formatDateISO(post.date)}</time> · {post.readingTime} min
        </p>
        <h1 className="text-[28px] font-medium leading-[1.2] tracking-[-0.015em]">{post.title}</h1>
        {post.description && (
          <p className="text-lg leading-[1.7] text-muted-foreground">{post.description}</p>
        )}
      </header>

      {/* The post's own ledger row: what the note led to, before reading it. */}
      <div className="mt-8 flex max-w-statement flex-wrap gap-x-6 gap-y-1 border-y py-4">
        <span className="shrink-0 grow-0 basis-[110px] pt-[3px] font-mono text-[11px] uppercase leading-[1.4] tracking-[0.08em] text-muted-foreground">
          Built with it
        </span>
        <span className="min-w-0 grow">
          <BuiltWith built={post.built} />
        </span>
      </div>

      {post.cover && (
        <div className="mt-8 max-w-statement overflow-hidden border">
          <Image
            src={`/blog/images/${post.cover}`}
            alt={post.title}
            width={800}
            height={400}
            className="w-full object-cover"
          />
        </div>
      )}

      <div className="mt-10">
        <PostBody content={post.content} />
      </div>

      <div className="mt-16 max-w-statement border-t pt-8">
        <Link href="/blog" className="link text-[15px]">
          All writing
        </Link>
      </div>
    </main>
  );
}
