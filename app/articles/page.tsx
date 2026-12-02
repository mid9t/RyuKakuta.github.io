import type { Metadata } from "next";
import { archiveRows, featuredWriting, isIsoDate } from "@/content/archive";
import { formatArticleDate, publicationsLead, publicationsTitle } from "@/content/articles";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/site/container";
import { FeaturedInk } from "@/components/publications/featured-ink";

export const metadata: Metadata = {
  title: publicationsTitle,
  description: publicationsLead(),
};

export default function ArticlesPage() {
  const rows = archiveRows();
  const featured = featuredWriting();

  return (
    <>
      <SiteHeader current="writing" />
      <main id="main">
        <Container className="pt-14 pb-20 sm:pt-20">
          <h1 className="font-serif text-pub font-medium text-ink">{publicationsTitle}</h1>
          <p className="mt-5 max-w-[38rem] text-lead text-text-2">{publicationsLead()}</p>
          {featured ? (
            <div className="mt-12">
              <FeaturedInk />
            </div>
          ) : null}

          <section aria-labelledby="notes-heading" className="pt-14">
            <h2 id="notes-heading" className="sr-only">
              All writing
            </h2>
            <div className="border-t border-ink">
              {rows.map((row) => (
                <a
                  key={row.id}
                  href={row.href}
                  className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[9rem_8rem_minmax(0,1fr)] sm:gap-6"
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {isIsoDate(row.date) ? (
                    <time dateTime={row.date} className="text-meta text-text-3">
                      {formatArticleDate(row.date)}
                    </time>
                  ) : (
                    <span className="text-meta text-text-3">Date not listed</span>
                  )}
                  <span className="text-meta text-text-3">{row.typeLabel}</span>
                  <span className="min-w-0">
                    <span className="block text-[17px] leading-snug font-medium text-ink">{row.title}</span>
                    <span className="mt-1 block max-w-[46rem] text-small text-text-2">{row.dek}</span>
                    {row.external ? <span className="sr-only"> (opens in new tab)</span> : null}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </Container>
      </main>
      <SiteFooter homeLink />
    </>
  );
}
