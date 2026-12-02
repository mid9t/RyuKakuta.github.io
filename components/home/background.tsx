import Link from "next/link";
import { experiences, projects } from "@/content/portfolio";
import { researchProjects } from "@/content/research";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

export function Background() {
  return (
    <section
      id="background"
      aria-labelledby="background-title"
      className="border-t border-rule py-20 sm:py-28"
    >
      <Container>
        <h2 id="background-title" className="font-serif text-section font-medium text-ink">
          Background
        </h2>
        <div className="mt-10 border-t border-ink">
          <article className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
            <p className="text-meta text-text-3">Graduated 2026</p>
            <div>
              <h3 className="text-[18px] leading-snug font-medium text-ink">
                UC Berkeley — Division of Data Science
              </h3>
            </div>
          </article>
          <article className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
            <p className="text-meta text-text-3">After graduation</p>
            <div>
              <h3 className="text-[18px] leading-snug font-medium text-ink">
                BlueDot Technical AI Safety Course
              </h3>
              <p className="mt-1 text-small text-text-2">Completed.</p>
            </div>
          </article>
          <article className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
            <p className="text-meta text-text-3">2026 — present</p>
            <div>
              <h3 className="text-[18px] leading-snug font-medium text-ink">AI safety research</h3>
              <ul className="mt-3 space-y-2 text-small text-text-2">
                {researchProjects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/projects/${project.slug}/`} className="font-medium text-ink">
                      {project.name}
                    </Link>
                    <span className="text-text-3"> — {project.status}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-[40rem] text-small text-text-2">
                On Skeptic, the repository lists Ryu as PI, with one research engineer and one
                software engineer. That role is not claimed for the other projects.
              </p>
            </div>
          </article>
          {experiences.map((item) => (
            <article
              key={item.company}
              className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="text-meta text-text-3">{item.period}</p>
              <div>
                <h3 className="text-[18px] leading-snug font-medium text-ink">
                  <SiteLink href={item.href}>{item.company}</SiteLink>
                </h3>
                <p className="mt-1 text-small text-text-2">{item.role}</p>
                <p className="mt-2 max-w-[40rem] text-small text-text-2">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-12 text-label font-medium text-text-3 uppercase">Other technical work</h3>
        <ul className="mt-4 border-t border-rule">
          {projects.map((project) => {
            const href = project.links[0]?.href;
            if (!href) return null;
            return (
              <li key={project.title} className="border-b border-rule py-4">
                <SiteLink href={href} className="font-medium text-ink">
                  {project.title}
                </SiteLink>
                <span className="text-small text-text-2"> — {project.short ?? project.description}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
