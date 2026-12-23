import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getRepos } from "@/lib/github";
import { formatDateISO } from "@/lib/blog";
import { Page } from "@/components/site/page";
import { Section } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Projects",
  description: "What I'm building, and what moved on GitHub.",
};

export default async function ProjectsPage() {
  const repos = await getRepos();

  return (
    <Page
      title="Projects"
      intro="What I'm building. The GitHub list below is read from what actually moved recently."
    >
      <Section title="Featured">
        <ul className="m-0 list-none p-0">
          {siteConfig.projects.map((project) => (
            <li key={project.name} className="flex flex-wrap gap-x-6 gap-y-1.5 border-t py-4 last:border-b">
              <span className="min-w-0 shrink grow basis-[340px]">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[19px] font-medium leading-[1.35] hover:text-primary"
                  >
                    {project.name}
                  </a>
                ) : (
                  <span className="text-[19px] font-medium leading-[1.35]">{project.name}</span>
                )}
                <span className="mt-[3px] block text-[15px] leading-[1.55] text-muted-foreground">
                  {project.description}
                </span>
              </span>
              <span className="flex min-w-0 shrink grow basis-[220px] items-center gap-[9px] self-start pt-1 font-mono text-[13px] text-muted-foreground">
                {project.highlight && (
                  <>
                    <span aria-hidden="true" className="inline-block size-[7px] shrink-0 rounded-full bg-primary" />
                    {project.highlight} ·
                  </>
                )}
                {project.tags.join(" · ")}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Recently pushed on GitHub" link={{ label: "Full profile", href: siteConfig.github.url }}>
        {repos.length === 0 ? (
          <p className="border-t py-4 text-muted-foreground">
            GitHub wasn&apos;t reachable when this page was built. The{" "}
            <a href={siteConfig.github.url} className="link text-foreground" target="_blank" rel="noopener noreferrer">
              profile
            </a>{" "}
            has everything.
          </p>
        ) : (
          <ul className="m-0 list-none p-0">
            {repos.map((repo) => (
              <li key={repo.name} className="flex flex-wrap gap-x-6 gap-y-1.5 border-t py-4 last:border-b">
                <time
                  dateTime={repo.pushedAt}
                  className="shrink-0 grow-0 basis-[110px] pt-[3px] font-mono text-[13px] text-muted-foreground"
                >
                  {formatDateISO(repo.pushedAt)}
                </time>
                <span className="flex min-w-0 shrink grow basis-[340px] flex-col gap-[3px]">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[15px] hover:text-primary"
                  >
                    {repo.name}
                  </a>
                  {repo.description && (
                    <span className="text-[15px] leading-[1.55] text-muted-foreground">{repo.description}</span>
                  )}
                </span>
                <span className="min-w-0 shrink grow basis-[200px] pt-[3px] font-mono text-[13px] text-muted-foreground">
                  {[repo.language?.toLowerCase(), repo.stars > 0 && `${repo.stars} star${repo.stars === 1 ? "" : "s"}`]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 font-mono text-[13px] text-muted-foreground">
          Read from GitHub when this page was built.
        </p>
      </Section>
    </Page>
  );
}
