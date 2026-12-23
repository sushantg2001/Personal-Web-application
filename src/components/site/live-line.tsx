import { getAllPosts } from "@/lib/blog";
import { getBuildInfo } from "@/lib/build-info";
import { Uptime } from "@/components/site/uptime";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// One line of real state under the homepage line. Every value is read at
// build time or from the server, and one that can't be read shows "-".
export function LiveLine() {
  const posts = getAllPosts();
  const builtOn = posts.filter((post) => post.built).length;
  const { sha, builtOn: day } = getBuildInfo();

  return (
    <p className="font-mono text-[13px] leading-[1.5] text-muted-foreground">
      {/* inline, so the dot stays with the first word when the line wraps */}
      <span aria-hidden="true" className="mr-[9px] inline-block size-[7px] rounded-full bg-primary align-[1px]" />
      live · build {sha ?? "-"} · built {day} · up <Uptime /> · {plural(posts.length, "note")},{" "}
      {builtOn} built on
    </p>
  );
}
