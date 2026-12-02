import Link from "next/link";
import { isIsoDate } from "@/content/archive";
import { articlesByGroup, formatArticleMonth } from "@/content/articles";
import { externalArticles, manuscripts } from "@/content/portfolio";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

function Row({
  href,
  meta,
  title,
  detail,
}: {
  href: string;
  meta: string;
  title: string;
  detail: string;
}) {
  return (
    <SiteLink href={href} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
      <span className="text-meta text-text-3">{meta}</span>
      <span className="min-w-0">
        <span className="block text-[17px] leading-snug font-medium text-ink">{title}</span>
        <span className="mt-1 block max-w-[46rem] text-small font-normal text-text-2">{detail}</span>
      </span>
    </SiteLink>
  );
}

export function Writing() {
  const technical = articlesByGroup("technical");
  const essays = articlesByGroup("essay");

  return (
    <section id="writing" aria-labelledby="writing-title" className="border-t border-rule py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="writing-title" className="font-serif text-section font-medium text-ink">
            Publications & writing
          </h2>
          <Link href="/articles/" className="text-nav text-accent">
            Archive
          </Link>
        </div>
        <p className="mt-4 max-w-[40rem] text-body text-text-2">Research, experiments, and ideas.</p>

        <h3 className="mt-12 text-label font-medium text-text-3 uppercase">Research publications</h3>
        <p className="mt-3 max-w-[40rem] text-small text-text-2">
          No paper is published, posted, or under review. The notes below are work being prepared.
        </p>
        <ul className="mt-4 border-t border-rule">
          {manuscripts.map((item) => (
            <li key={item.topic} className="border-b border-rule py-5">
              <p className="text-meta text-text-3">{item.status}</p>
              <p className="mt-1 text-[17px] leading-snug font-medium text-ink">{item.topic}</p>
              <p className="mt-1 max-w-[46rem] text-small text-text-2">{item.note}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-label font-medium text-text-3 uppercase">Technical articles</h3>
        <div className="mt-4 border-t border-rule">
          {externalArticles.map((article) => (
            <Row
              key={article.href}
              href={article.href}
              meta={isIsoDate(article.date) ? formatArticleMonth(article.date) : "Date not listed"}
              title={article.title}
              detail={`${article.summary} ${article.outlet}, ${article.platform}.`}
            />
          ))}
          {technical.map((article) => (
            <Row
              key={article.slug}
              href={`/articles/${article.slug}/`}
              meta={formatArticleMonth(article.date)}
              title={article.title}
              detail={article.dek}
            />
          ))}
        </div>

        <h3 className="mt-12 text-label font-medium text-text-3 uppercase">Essays</h3>
        <div className="mt-4 border-t border-rule">
          {essays.map((article) => (
            <Row
              key={article.slug}
              href={`/articles/${article.slug}/`}
              meta={formatArticleMonth(article.date)}
              title={article.title}
              detail={article.dek}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
