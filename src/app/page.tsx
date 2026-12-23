import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/blog";
import { Page } from "@/components/site/page";
import { Section } from "@/components/site/section";
import { LiveLine } from "@/components/site/live-line";
import { Ledger } from "@/components/site/ledger";
import { FactList } from "@/components/site/fact-list";

const LEDGER_ROWS = 6;

export default function Home() {
  const posts = getAllPosts();

  return (
    <Page>
      <section className="flex max-w-statement flex-col gap-[18px]">
        <h1 className="text-[36px] font-medium leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
          {siteConfig.headline}
        </h1>
        <LiveLine />
        <p className="text-lg leading-[1.7]">
          I&apos;m a software engineer at{" "}
          <a href={siteConfig.barco.url} className="link" target="_blank" rel="noopener noreferrer">
            Barco
          </a>{" "}
          in {siteConfig.location}. There I cut build times from 24 hours to 4, moved our
          infrastructure without downtime, and built real-time observability from scratch. Next:
          AI infrastructure and MLOps.
        </p>
        <p className="text-lg leading-[1.7]">
          Below is my ledger. Each line is something I learned and wrote down, next to what I
          built with it.
        </p>
      </section>

      {posts.length > 0 && (
        <Section
          title="Ledger"
          link={posts.length > LEDGER_ROWS ? { label: "Full ledger", href: "/ledger" } : undefined}
        >
          <Ledger posts={posts.slice(0, LEDGER_ROWS)} />
        </Section>
      )}

      <Section title="Built at Barco">
        <FactList facts={siteConfig.barco.facts} />
      </Section>
    </Page>
  );
}
