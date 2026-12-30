import type { Metadata } from "next";
import Link from "next/link";
import {
  articleHref,
  articlesByGroup,
  formatArticleMonth,
  isIsoDate,
  type Article,
} from "@/content/articles";
import {
  externalArticles,
  manuscripts,
  manuscriptsHeading,
  publicationHref,
  publications,
} from "@/content/portfolio";
import { getResearchProject } from "@/content/research";
import { Aside, CompactPage, Group, Row, entryName } from "@/components/site/compact";
import { SiteLink } from "@/components/site/site-link";
import { Citation } from "@/components/publications/citation";
import { PaperLinks } from "@/components/publications/paper-links";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical articles and essays on uncertainty estimation, model monitoring, and evidential deep learning.",
};

function Month({ date }: { date: string }) {
  return <time dateTime={date}>{formatArticleMonth(date)}</time>;
}

function ArticleRows({ items }: { items: Article[] }) {
  return items.map((article) => (
    <Row key={article.slug} meta={<Month date={article.date} />}>
      <SiteLink href={articleHref(article.slug)} className={entryName}>
        {article.title}
      </SiteLink>
    </Row>
  ));
}

export default function ArticlesPage() {
  return (
    <CompactPage current="writing" title="Writing">
      {publications.length > 0 ? (
        <Group id="papers" title="Papers">
          {publications.map((paper) => {
            const href = publicationHref(paper);
            return (
              <Row key={paper.title} meta={paper.year}>
                {href ? (
                  <SiteLink href={href} className={entryName}>
                    {paper.title}
                  </SiteLink>
                ) : (
                  <span className={entryName}>{paper.title}</span>
                )}
                <Citation publication={paper} />
                <PaperLinks links={paper.links} />
              </Row>
            );
          })}
        </Group>
      ) : null}

      <Group id="technical" title="Technical articles">
        {externalArticles.map((article) => {
          const dated = isIsoDate(article.date);
          return (
            <Row key={article.href} meta={dated ? <Month date={article.date} /> : article.platform}>
              <SiteLink href={article.href} className={entryName}>
                {article.title}
              </SiteLink>
              {dated ? <Aside>{article.platform}</Aside> : null}
            </Row>
          );
        })}
        <ArticleRows items={articlesByGroup("technical")} />
      </Group>

      <Group id="essays" title="Essays">
        <ArticleRows items={articlesByGroup("essay")} />
      </Group>

      <Group id="in-preparation" title={manuscriptsHeading}>
        {manuscripts.map((item) => (
          <Row
            key={item.topic}
            meta={
              <Link href={`/projects/${item.projectSlug}/`}>
                {getResearchProject(item.projectSlug)?.name}
              </Link>
            }
          >
            {item.topic}
          </Row>
        ))}
      </Group>
    </CompactPage>
  );
}
