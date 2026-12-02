import { Container } from "@/components/site/container";

const AREAS = [
  {
    name: "Mechanistic interpretability",
    standing: "Broader interest",
    description:
      "Understanding the internal representations and mechanisms underlying model behavior.",
    keywords: [
      "Internal representations",
      "Activation analysis",
      "Model mechanisms",
      "Beyond observable outputs",
    ],
  },
  {
    name: "Uncertainty estimation and calibration",
    standing: "Current work",
    description:
      "Understanding when models know, when they do not know, and when their confidence is misleading.",
    keywords: [
      "Epistemic uncertainty",
      "Calibration",
      "Out-of-distribution detection",
      "Selective prediction",
    ],
  },
  {
    name: "AI auditing and evaluation",
    standing: "Current work",
    description:
      "Developing rigorous methods to detect false discoveries, evaluate reliability, and identify potential failures.",
    keywords: [
      "False positive analysis",
      "False discovery rates",
      "Evaluation reliability",
      "Robustness testing",
    ],
  },
  {
    name: "AI safety research",
    standing: "Current work",
    description:
      "Evaluation and monitoring methods that support meaningful human oversight of increasingly capable systems.",
    keywords: [
      "Model monitoring",
      "Safety evaluation",
      "Reliable deferral",
      "Model limitations",
    ],
  },
];

export function ResearchInterests() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-title"
      className="border-t border-rule py-20 sm:py-28"
    >
      <Container>
        <h2 id="interests-title" className="font-serif text-section font-medium text-ink">
          Research interests
        </h2>
        <p className="mt-4 max-w-[40rem] text-body text-text-2">
          My research interests center on understanding when AI systems can be trusted, how their
          internal mechanisms influence their behavior, and how we can rigorously evaluate their
          reliability.
        </p>
        <div className="mt-12 grid border-t border-rule sm:grid-cols-2">
          {AREAS.map((area) => (
            <article
              key={area.name}
              className="border-b border-rule py-8 sm:odd:pr-10 sm:even:border-l sm:even:pl-10"
            >
              <p className="text-label font-medium text-text-3 uppercase">{area.standing}</p>
              <h3 className="mt-3 font-serif text-item font-medium text-ink">{area.name}</h3>
              <p className="mt-3 max-w-[36rem] text-small text-text-2">{area.description}</p>
              <p className="mt-4 text-meta text-text-3">{area.keywords.join(" · ")}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
