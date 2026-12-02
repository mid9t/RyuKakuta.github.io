import { profile } from "@/content/portfolio";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

const PARAGRAPHS = [
  "I want to dedicate myself to AI safety research, particularly in developing methods to understand, audit, and evaluate increasingly capable AI systems.",
  "I am especially interested in the gap between what AI systems can do and what humans understand about how they work.",
  "My long-term goal is to contribute to research that makes AI systems more interpretable, reliable, and amenable to meaningful human oversight.",
];

export function FutureDirection() {
  return (
    <section id="direction" aria-labelledby="direction-title" className="border-t border-rule py-20 sm:py-28">
      <Container>
        <h2 id="direction-title" className="max-w-[16em] font-serif text-section font-medium text-ink">
          Where I want to contribute
        </h2>
        <div className="mt-8 max-w-[38rem] space-y-5 text-body text-ink">
          {PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-nav">
          <a href="#contact" className="font-medium text-accent">
            Contact
          </a>
          <SiteLink href={`mailto:${profile.email}`} className="font-medium text-accent">
            Email
          </SiteLink>
          <SiteLink href="https://github.com/mid9t" className="font-medium text-accent">
            GitHub
          </SiteLink>
          <SiteLink href="https://www.linkedin.com/in/kakury/" className="font-medium text-accent">
            LinkedIn
          </SiteLink>
        </p>
      </Container>
    </section>
  );
}
