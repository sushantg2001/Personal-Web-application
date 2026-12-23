import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { Page } from "@/components/site/page";
import { WritingList } from "@/components/site/writing-list";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on what I learn while I build: infrastructure, working with Claude, and notes that compound.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Page
      title="Writing"
      intro={
        posts.length === 0
          ? "Nothing here yet."
          : `${posts.length} note${posts.length === 1 ? "" : "s"}, newest first. The ledger shows what I built with each one.`
      }
    >
      {posts.length > 0 && <WritingList posts={posts} />}
    </Page>
  );
}
