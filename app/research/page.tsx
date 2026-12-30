import type { Metadata } from "next";
import Link from "next/link";
import { researchProjects } from "@/content/research";
import { CompactPage, Row, accentLink } from "@/components/site/compact";
import { SiteLink } from "@/components/site/site-link";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research projects on model uncertainty, false discoveries in automated research, and probe-to-LLM deferral.",
};

export default function ResearchPage() {
  return (
    <CompactPage current="research" title="Research">
      <ul className="border-t border-ink">
        {researchProjects.map((project) => (
          <Row key={project.slug} meta={project.status} roomy>
            <h2 className="font-serif text-[20px] leading-snug font-medium text-ink">
              <Link href={`/projects/${project.slug}/`} className="block">{project.title}</Link>
            </h2>
            <p className="mt-1 text-[14px] leading-normal text-text-2">{project.summary}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 text-[13px] leading-5 text-text-3">
              <span>{project.role ? `${project.name} · ${project.role}` : project.name}</span>
              {project.links.map((link) => (
                <SiteLink
                  key={link.href}
                  href={link.href}
                  className={accentLink}
                  ariaLabel={`${project.name} ${link.label.toLowerCase()}`}
                >
                  {link.label}
                </SiteLink>
              ))}
            </p>
          </Row>
        ))}
      </ul>
    </CompactPage>
  );
}
