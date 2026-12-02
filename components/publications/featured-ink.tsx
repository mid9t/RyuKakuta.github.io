import { ArrowRight } from "lucide-react";
import { featuredWriting } from "@/content/archive";
import { publicationHref } from "@/content/portfolio";
import { SiteLink } from "@/components/site/site-link";
import { Citation } from "@/components/publications/citation";

export function FeaturedInk() {
  const featured = featuredWriting();
  if (!featured) return null;

  if (featured.kind === "external") {
    const article = featured.article;
    return (
      <SiteLink href={article.href} className="block max-w-[44rem] border border-rule p-6 sm:p-8">
        <p className="text-label font-medium text-text-3 uppercase">
          Published · {article.outlet}
        </p>
        <h2 className="mt-3 font-serif text-item font-medium text-ink">{article.title}</h2>
        <p className="mt-3 text-small text-text-2">{article.detail ?? article.summary}</p>
        <p className="mt-5 inline-flex items-center gap-1 text-nav font-medium text-accent">
          Read on {article.platform}
          <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </p>
      </SiteLink>
    );
  }

  const publication = featured.publication;
  const href = publicationHref(publication);
  const label = publication.links.pdf ? "PDF" : publication.links.arxiv ? "arXiv" : "Code";
  const body = (
    <>
      <p className="text-label font-medium text-text-3 uppercase">Paper</p>
      <h2 className="mt-3 font-serif text-item font-medium text-ink">{publication.title}</h2>
      <Citation publication={publication} className="mt-3" />
      {publication.abstract ? <p className="mt-3 text-small text-text-2">{publication.abstract}</p> : null}
      {href ? (
        <p className="mt-5 inline-flex items-center gap-1 text-nav font-medium text-accent">
          {label}
          <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </p>
      ) : null}
    </>
  );

  if (!href) {
    return <article className="max-w-[44rem] border border-rule p-6 sm:p-8">{body}</article>;
  }

  return (
    <SiteLink href={href} className="block max-w-[44rem] border border-rule p-6 sm:p-8">
      {body}
    </SiteLink>
  );
}
