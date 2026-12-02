import { withBase, BASE_PATH } from "@/lib/site";

export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Email";
  href: string;
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  href: string;
  description: string;
  technologies: string[];
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  links: ProjectLink[];
  description: string;
  question?: string;
  short?: string;
  technologies: string[];
  statusLabel: string;
  area: string;
  tier: "featured" | "selected" | "also";
};

export type ExternalArticle = {
  title: string;
  outlet: string;
  platform: string;
  href: string;
  date: string;
  summary: string;
  /** Longer standfirst for the publications-page ink block. */
  detail?: string;
  codeHref?: string;
};

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  date: string;
  abstract?: string;
  links: { pdf?: string; arxiv?: string; code?: string };
};

export const metaDescription =
  "Research in AI safety, interpretability, uncertainty estimation, and model evaluation. Exploring how to understand and evaluate increasingly capable AI systems.";

export const profile = {
  name: "Ryu Kakuta",
  role: "AI Safety Research",
  eyebrow: "AI Safety · Interpretability · Evaluation",
  headline: "I study whether we can trust what AI systems tell us.",
  bio: "Understanding uncertainty, detecting false discoveries, and evaluating AI systems beyond their outputs.",
  availability: "Open to conversations on AI safety research",
  email: "kakuryu555@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1C9Dhx1d-iXLT55JD-BOZ-fEj9R-vqj1i/view?usp=sharing",
  ogImage: `${BASE_PATH}/assets/images/profile.jpg`,
};

export const keywords = [
  "AI Safety",
  "Interpretability",
  "Uncertainty Estimation",
  "Model Evaluation",
  "AI Auditing",
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/mid9t" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kakury/" },
  { label: "Email", href: `mailto:${profile.email}` },
];

export const experiences: Experience[] = [
  {
    period: "February 2026 — Current",
    role: "AI Evaluation Engineer (Contract), Post-Training",
    company: "Handshake",
    href: "https://joinhandshake.com",
    description:
      "RL environments and containerized coding tasks for frontier agents: scoring gates, difficulty calibration (avg@8 ≤ 0.5), and telling task-design failures from harness failures.",
    technologies: [
      "Python",
      "Docker",
      "Evaluation Harnesses",
      "Agent Evaluation",
      "Reproducibility",
    ],
  },
  {
    period: "February 2025 — December 2025",
    role: "Research Software Engineer Intern, ML Infrastructure",
    company: "Fractal Analytics",
    href: "https://fractal.ai",
    description:
      "Built an ML system for sales-forecast anomaly diagnosis, with data-quality checks before results reached decision-makers.",
    technologies: ["Python", "ETL", "SQL", "SHAP", "Statistical Modeling", "Data Quality"],
  },
  {
    period: "December 2022 — August 2023",
    role: "Data Systems Intern",
    company: "Terra Drone Corporation",
    href: "https://terra-drone.net/global/",
    description:
      "Built automated Google Cloud and SQL pipelines that made production reporting reproducible.",
    technologies: ["Google Cloud", "SQL", "Data Pipelines"],
  },
];

export const projects: Project[] = [
  {
    title: "GeoGenie",
    tier: "selected",
    statusLabel: "",
    area: "Spatial AI",
    links: [{ label: "GitHub", href: "https://github.com/mid9t/GeoGenie" }],
    description:
      "Natural-language spatial search. An LLM turns free-text intent into structured queries over hand-built geometric indexes, benchmarked down to the commit.",
    technologies: ["Python", "NumPy", "FastAPI", "LLMs"],
  },
  {
    title: "RCA-Demo",
    tier: "also",
    statusLabel: "",
    area: "Applied ML",
    links: [{ label: "GitHub", href: "https://github.com/mid9t/RCA-Demo" }],
    short: "root-cause analysis for sales anomalies",
    description: "Automated root-cause analysis for sales anomalies on synthetic data.",
    technologies: ["Python", "SHAP", "Statistical Modeling"],
  },
  {
    title: "EEG-based Depression Classification",
    tier: "also",
    statusLabel: "",
    area: "Clinical ML",
    links: [{ label: "Project page", href: withBase("/projects/eeg-based-mdd-classification/") }],
    short: "leakage-safe clinical pipeline",
    description:
      "CNNs on effective-connectivity EEG features, built around evaluation rigor and leakage prevention.",
    technologies: ["Python", "CNNs", "Granger Causality"],
  },
];

/**
 * Date is unknown. Non-ISO values sort ahead of dated pieces until a real
 * publication date is supplied.
 */
export const externalArticles: ExternalArticle[] = [
  {
    title: "Does Density Help Out-of-Scope Detection? Auditing DAEDL on BERT",
    outlet: "Data Science Collective",
    platform: "Medium",
    href: "https://medium.com/data-science-collective/does-density-help-out-of-scope-detection-auditing-daedl-on-bert-04fcdb7ac8d4",
    date: "2026-MM-DD",
    summary:
      "The public write-up of Epic Ranker. On CLINC150, multiplicative density scaling did not earn a better out-of-scope detector.",
    detail:
      "Density-aware evidential deep learning, ported from vision to BERT and tested on CLINC150. The project page carries the repository's seed-mean table; this essay is the public write-up.",
    codeHref: "https://github.com/mid9t/ER-1-Epistemic-Ranker-",
  },
];

/** Formal papers. Empty until a real title, author list, and link exist. */
export const publications: Publication[] = [];

/**
 * Topics being written up. These are not submissions and not acceptances.
 * ICML is a target venue only.
 */
export const manuscripts: Manuscript[] = [
  {
    topic: "False discovery rates in automated research",
    status: "In preparation",
    note: "Draws on Skeptic. No manuscript title yet. ICML is a target venue, not a submission or an acceptance.",
  },
  {
    topic: "Activation-based probing and monitoring",
    status: "In preparation",
    note: "Draws on the activation-monitoring study. No manuscript title yet. ICML is a target venue, not a submission or an acceptance.",
  },
];

export type Manuscript = {
  topic: string;
  status: "In preparation";
  note: string;
};

export function publicationHref(publication: Publication): string {
  return publication.links.pdf ?? publication.links.arxiv ?? publication.links.code ?? "";
}
