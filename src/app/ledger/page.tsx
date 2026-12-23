import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { Page } from "@/components/site/page";
import { Ledger } from "@/components/site/ledger";

export const metadata: Metadata = {
  title: "Ledger",
  description: "Every note I've written, next to what I built with it.",
};

export default function LedgerPage() {
  const posts = getAllPosts();
  const builtOn = posts.filter((post) => post.built).length;

  return (
    <Page
      title="Ledger"
      intro={
        posts.length === 0
          ? "Nothing here yet."
          : `Every note I've written, newest first, next to what I built with it. ${builtOn} of ${posts.length} are built on.`
      }
    >
      {posts.length > 0 && <Ledger posts={posts} />}
    </Page>
  );
}
