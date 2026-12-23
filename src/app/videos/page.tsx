import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Page } from "@/components/site/page";
import { Section } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Screen-share walkthroughs of the systems on this site: Claude workflows, self-hosting, and knowledge management.",
};

export default function VideosPage() {
  const videos = siteConfig.videos;

  return (
    <Page
      title="Videos"
      intro="The writing on this site explains the systems. The videos will show them running, unedited where it counts."
    >
      {videos.length === 0 ? (
        <>
          <Section title="Planned series">
            <ul className="m-0 list-none p-0">
              {siteConfig.focusAreas.map((area) => (
                <li key={area.title} className="flex flex-col gap-1 border-t py-4 last:border-b">
                  <h3 className="text-[19px] font-medium leading-[1.35]">{area.title}</h3>
                  <p className="text-[15px] leading-[1.55] text-muted-foreground">{area.description}</p>
                </li>
              ))}
            </ul>
          </Section>

          <p className="max-w-statement text-lg leading-[1.7]">
            First uploads are on the way. Subscribe on{" "}
            <a href={siteConfig.youtube.channelUrl} className="link" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>{" "}
            and they&apos;ll find you, or read the{" "}
            <Link href="/blog" className="link">
              writing
            </Link>{" "}
            in the meantime. Same systems, text first.
          </p>
        </>
      ) : (
        <ul className="m-0 list-none p-0">
          {videos.map((video) => (
            <li key={video.id} className="flex flex-wrap gap-x-6 gap-y-1.5 border-t py-4 last:border-b">
              <span className="shrink-0 grow-0 basis-[110px] pt-[3px] font-mono text-[13px] text-muted-foreground">
                {video.date ?? "-"}
              </span>
              <span className="flex min-w-0 shrink grow basis-[340px] flex-col gap-[3px]">
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[19px] font-medium leading-[1.35] hover:text-primary"
                >
                  {video.title}
                </a>
                <span className="text-[15px] leading-[1.55] text-muted-foreground">{video.description}</span>
              </span>
              {video.topic && (
                <span className="min-w-0 shrink grow basis-[200px] pt-[3px] font-mono text-[13px] text-muted-foreground">
                  {video.topic}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
