import Link from "next/link";
import { researchProjects } from "@/content/research";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

export function ResearchOverview() {
  return (
    <section id="research" aria-labelledby="research-title" className="border-t border-rule py-20 sm:py-28">
      <Container>
        <h2 id="research-title" className="font-serif text-section font-medium text-ink">
          Research
        </h2>
        <p className="mt-4 max-w-[40rem] text-lead text-text-2">
          Making AI systems more understandable and trustworthy.
        </p>
        <p className="mt-4 max-w-[40rem] text-body text-text-2">
          How can we determine whether the signals, judgments, and improvements produced by AI
          systems are actually reliable? The three projects ask that question at different levels.
        </p>
        <div className="mt-12 border-t border-ink">
          {researchProjects.map((project) => (
            <article key={project.slug} className="border-b border-rule py-8 sm:py-10">
              <div className="grid gap-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
                <div>
                  <p className="text-meta text-text-3">{project.status}</p>
                  <p className="mt-1 text-meta text-text-3">{project.area}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-label font-medium text-text-3 uppercase">{project.name}</p>
                  <h3 className="mt-2 font-serif text-item font-medium text-ink">
                    <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
                  </h3>
                  <dl className="mt-5 max-w-[42rem] space-y-3 text-small text-text-2">
                    <div>
                      <dt className="text-meta text-text-3">Question</dt>
                      <dd className="mt-1">{project.question}</dd>
                    </div>
                    <div>
                      <dt className="text-meta text-text-3">Why it matters</dt>
                      <dd className="mt-1">{project.motivation}</dd>
                    </div>
                    <div>
                      <dt className="text-meta text-text-3">Approach</dt>
                      <dd className="mt-1">{project.approach}</dd>
                    </div>
                    <div>
                      <dt className="text-meta text-text-3">
                        {project.status === "Completed" ? "Finding" : "Where it stands"}
                      </dt>
                      <dd className="mt-1">{project.outcome}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-meta text-text-3">{project.technologies.join(" · ")}</p>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-nav">
                    <Link href={`/projects/${project.slug}/`} className="font-medium text-accent">
                      Project
                    </Link>
                    {project.links.map((link) => (
                      <SiteLink key={link.href} href={link.href} className="font-medium text-accent">
                        {link.label}
                      </SiteLink>
                    ))}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
