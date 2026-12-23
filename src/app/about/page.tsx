import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Page } from "@/components/site/page";
import { Section } from "@/components/site/section";
import { FactList } from "@/components/site/fact-list";

export const metadata: Metadata = {
  title: "About",
  description: "Software engineer at Barco in New Delhi, working toward AI infrastructure and MLOps.",
};

const elsewhere = [
  { label: "Projects", href: "/projects", text: "What I'm building, and what moved on GitHub." },
  { label: "Now", href: "/now", text: "What has my attention." },
  { label: "Videos", href: "/videos", text: "Walkthroughs of the systems, once they're recorded." },
  { label: "Terminal", href: "/terminal", text: "This site's first homepage, kept as an easter egg." },
];

export default function AboutPage() {
  return (
    <Page title="About" intro={siteConfig.headline}>
      <section className="flex max-w-statement flex-col gap-4 text-lg leading-[1.7]">
        <p>
          I&apos;m {siteConfig.name}, a software engineer at{" "}
          <a href={siteConfig.barco.url} className="link" target="_blank" rel="noopener noreferrer">
            Barco
          </a>{" "}
          in {siteConfig.location}. I graduated from IIIT Delhi in 2023.
        </p>
        <p>
          At Barco I cut build times from 24 hours to 4, moved our infrastructure without downtime,
          and built real-time observability from scratch. Next, I want to do the same work in AI
          infrastructure and MLOps.
        </p>
        <p>
          I understand a system before I change it, and I write down what I learn. The{" "}
          <Link href="/ledger" className="link">
            ledger
          </Link>{" "}
          pairs each note with what I built with it.
        </p>
      </section>

      <Section title="Built at Barco">
        <FactList facts={siteConfig.barco.facts} />
      </Section>

      <Section title="Also on this site">
        <ul className="m-0 list-none p-0">
          {elsewhere.map((item) => (
            <li key={item.href} className="flex flex-wrap gap-x-6 gap-y-1 border-t py-3.5 last:border-b">
              <Link href={item.href} className="link shrink-0 grow-0 basis-[220px]">
                {item.label}
              </Link>
              <span className="min-w-0 shrink grow basis-[360px] text-muted-foreground">{item.text}</span>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}
