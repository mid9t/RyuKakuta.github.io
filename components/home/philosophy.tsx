import { Container } from "@/components/site/container";
import { Ridge } from "@/components/home/ridge";

const PARAGRAPHS = [
  "I am interested in the underlying laws and principles that govern nature and existence. Through hiking, philosophical exploration, and life-threatening experiences, I have developed a growing awareness of impermanence. Recognizing the transient nature of existence has led me to continually question what truly matters and what I should dedicate my life to.",
  "One thing I increasingly worry about is how easily we underestimate the importance of understanding.",
  "As AI systems become capable of handling increasingly complex tasks, we risk reducing our role to simply checking whether their outputs are correct. But verifying an outcome is fundamentally different from understanding the underlying mechanisms that produced it.",
  "I believe this distinction will become increasingly important as AI systems grow more capable. If we gradually lower our standards for understanding, we may lose the ability to recognize subtle failures, anticipate unintended consequences, and intervene when systems behave unexpectedly.",
  "This concern motivates my interest in AI interpretability, uncertainty estimation, and rigorous model evaluation. I want to contribute to a future in which humans can do more than simply verify AI outputs—we can understand, evaluate, and meaningfully oversee the systems we build.",
];

export function Philosophy() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-rule py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,38rem)_minmax(12rem,1fr)] lg:gap-16">
          <div>
            <h2 id="about-title" className="font-serif text-section font-medium text-ink">
              Why I care about understanding
            </h2>
            <div className="mt-8 max-w-[38rem] space-y-5 text-body text-ink">
              {PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:pt-16">
            <Ridge />
          </div>
        </div>
      </Container>
    </section>
  );
}
