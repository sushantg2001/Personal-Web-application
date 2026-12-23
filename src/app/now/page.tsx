import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Page } from "@/components/site/page";

export const metadata: Metadata = {
  title: "Now",
  description: "What I'm focused on right now.",
};

export default function NowPage() {
  const { updated, items } = siteConfig.now;

  return (
    <Page
      title="Now"
      intro={
        <>
          What has my attention. Updated <span className="font-mono text-[15px]">{updated}</span>.
        </>
      }
    >
      <ul className="m-0 max-w-statement list-none p-0">
        {items.map((item) => (
          <li key={item.title} className="flex flex-col gap-1 border-t py-4 last:border-b">
            <h2 className="text-[19px] font-medium leading-[1.35]">{item.title}</h2>
            <p className="text-[15px] leading-[1.55] text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ul>

      <p className="max-w-statement text-[15px] text-muted-foreground">
        This is a{" "}
        <a
          href="https://nownownow.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="link text-foreground"
        >
          now page
        </a>
        , a public answer to &ldquo;what are you up to these days?&rdquo; It changes when life does.
      </p>
    </Page>
  );
}
