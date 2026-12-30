import { BASE_PATH } from "@/lib/site";

export type ArticleGroup = "technical" | "essay";

export type Article = {
  slug: string;
  group: ArticleGroup;
  date: string; // ISO (YYYY-MM-DD)
  title: string;
};

/**
 * Single source of truth for the writing list at `/articles/`.
 * Each article body is a hand-authored, self-contained HTML page kept under
 * `public/articles/<slug>/index.html`. Display order is always date-descending
 * via `sortedArticles()` — do not rely on this array's order.
 */
export const articles: Article[] = [
  {
    slug: "gate1-writeup",
    group: "technical",
    date: "2026-12-30",
    title: "Gate 1 passed, but the deciding test has little room: an open probe-to-LLM cascade",
  },
  {
    slug: "evidential_bert_part2",
    group: "technical",
    date: "2026-10-15",
    title:
      "Evidential BERT on CLINC150, part 2: measuring whether the density term earns its place",
  },
  {
    slug: "evidential_bert_article",
    group: "technical",
    date: "2026-07-21",
    title:
      "Evidential BERT on CLINC150: what breaks when you port density-aware EDL from pixels to language",
  },
  {
    slug: "classic-edl-analysis",
    group: "technical",
    date: "2026-04-09",
    title: "EDL Phase 2 — PDF Analysis & Evaluation",
  },
  {
    slug: "edl-summary",
    group: "technical",
    date: "2026-04-08",
    title: "EDL Robustness & Metrics",
  },
  {
    slug: "edl-debate",
    group: "essay",
    date: "2026-03-28",
    title: "Are EDL's Uncertainty Claims a Mirage?",
  },
  {
    slug: "evidential-deep-learning",
    group: "essay",
    date: "2026-03-25",
    title: "Bridging Research LLMs and Business Reality via Evidential Deep Learning",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function sortedArticles(): Article[] {
  return [...articles].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** "Oct 2026" */
export function formatArticleMonth(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

export function articleHref(slug: string): string {
  return `${BASE_PATH}/articles/${slug}/`;
}

export function articlesByGroup(group: ArticleGroup): Article[] {
  return sortedArticles().filter((article) => article.group === group);
}
