import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { education, experiences, projects } from "@/content/portfolio";
import { researchProjects } from "@/content/research";
import { Aside, CompactPage, Group, Row, entryName } from "@/components/site/compact";
import { SiteLink } from "@/components/site/site-link";

export const metadata: Metadata = {
  title: "Background",
  description: "Research and engineering experience, education, and earlier projects.",
};

const detail = "text-[14px] leading-5 text-text-2";

export default function BackgroundPage() {
  return (
    <CompactPage current="background" title="Background">
      <Group id="experience" title="Experience">
        <Row meta="2026 – now">
          <span className={entryName}>AI safety research</span>
          <p className={detail}>
            {researchProjects.map((project, index) => (
              <Fragment key={project.slug}>
                {index > 0 ? ", " : null}
                <Link href={`/projects/${project.slug}/`}>{project.name}</Link>
                {project.roleDetail ? ` (${project.roleDetail})` : null}
              </Fragment>
            ))}
          </p>
        </Row>
        {experiences.map((item) => (
          <Row key={item.company} meta={item.period}>
            <SiteLink href={item.href} className={entryName}>
              {item.company}
            </SiteLink>
            <Aside>{item.role}</Aside>
            <p className={detail}>{item.description}</p>
          </Row>
        ))}
      </Group>

      <Group id="education" title="Education & training">
        {education.map((item) => (
          <Row key={item.school} meta={item.period}>
            <span className={entryName}>{item.school}</span>
            <Aside>{item.program}</Aside>
          </Row>
        ))}
      </Group>

      <Group id="other-projects" title="Other projects">
        {projects.map((project) => (
          <Row key={project.title} meta={project.area}>
            <SiteLink href={project.href} className={entryName}>
              {project.title}
            </SiteLink>
            <Aside>{project.short}</Aside>
          </Row>
        ))}
      </Group>
    </CompactPage>
  );
}
