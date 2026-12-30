import Link from "next/link";
import { externalArticles, interests, intro, profile } from "@/content/portfolio";
import { researchProjects } from "@/content/research";
import { Aside, CompactPage, Group, Row, entryName } from "@/components/site/compact";
import { LegacyHashRedirect } from "@/components/site/legacy-hash-redirect";
import { SiteLink } from "@/components/site/site-link";

export default function HomePage() {
  return (
    <CompactPage current="about">
      <LegacyHashRedirect />
      <section id="about">
        <h1 className="max-w-[16em] font-serif text-[30px] leading-[1.15] font-medium tracking-[-0.02em] text-balance text-ink sm:text-[34px]">
          {profile.headline}
        </h1>
        <div className="mt-3 max-w-[44rem] space-y-2.5 text-[16px] leading-[1.55] text-text-2">
          <p>{intro.motivation}</p>
          <p>
            {intro.current.before}
            <Link href={intro.current.href} className="text-accent underline underline-offset-4">
              {intro.current.linkLabel}
            </Link>
            {intro.current.after}
          </p>
        </div>
      </section>

      <Group id="interests" title="Research interests">
        {interests.map((item) => (
          <Row key={item.label} meta={item.label}>
            {item.areas.join(" · ")}
          </Row>
        ))}
      </Group>

      <Group id="research-index" title="Research" more={{ label: "See details", href: "/research/" }}>
        {researchProjects.map((project) => (
          <Row key={project.slug} meta={project.status}>
            <Link href={`/projects/${project.slug}/`} className={entryName}>
              {project.name}
            </Link>
            <Aside>{project.title}</Aside>
          </Row>
        ))}
      </Group>

      <Group id="selected-writing" title="Selected writing" more={{ label: "See all", href: "/articles/" }}>
        {externalArticles.map((article) => (
          <Row key={article.href} meta={article.platform}>
            <SiteLink href={article.href} className={entryName}>
              {article.title}
            </SiteLink>
          </Row>
        ))}
      </Group>
    </CompactPage>
  );
}
