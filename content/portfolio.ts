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
};

export type Education = {
  period: string;
  school: string;
  program: string;
};

export type Project = {
  title: string;
  href: string;
  short: string;
  area: string;
};

export type ExternalArticle = {
  title: string;
  platform: string;
  href: string;
  date: string;
};

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  date: string;
  links: { pdf?: string; arxiv?: string; code?: string };
};

export type Manuscript = {
  topic: string;
  projectSlug: string;
};

export const metaDescription =
  "Research in AI safety, interpretability, uncertainty estimation, and model evaluation. Exploring how to understand and evaluate increasingly capable AI systems.";

export const profile = {
  name: "Ryu Kakuta",
  headline: "I study whether we can trust what AI systems tell us.",
  availability: "Open to AI safety research conversations",
  email: "kakuryu555@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1C9Dhx1d-iXLT55JD-BOZ-fEj9R-vqj1i/view?usp=sharing",
  ogImage: `${BASE_PATH}/assets/images/profile.jpg`,
};

export const intro = {
  motivation:
    "As AI grows more capable, we risk settling for checking its outputs. I want to build methods that let people understand, audit, and oversee the systems behind them.",
  /** The linked phrase sits between `before` and `after`. */
  current: {
    before: "I’m currently working on ",
    linkLabel: "a project",
    href: "/projects/activation-monitoring/",
    after:
      " that tests whether density or uncertainty signals carry information about harmful and jailbreak prompts. I’ve rebuilt DeepMind’s probe-to-LLM cascade study with open models and datasets so others can replicate it, and my next step is to test the two signals. In 2027, I plan to work on scheming and obfuscation.",
  },
};

export const interests = [
  {
    label: "Current work",
    areas: ["Uncertainty & calibration", "AI auditing & evaluation", "AI safety monitoring"],
  },
  { label: "Broader interest", areas: ["Mechanistic interpretability"] },
];

export const socials: SocialLink[] = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: "https://github.com/mid9t" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kakury/" },
];

export const experiences: Experience[] = [
  {
    period: "Feb 2026 – now",
    role: "AI Evaluation Engineer, Post-Training",
    company: "Handshake",
    href: "https://joinhandshake.com",
    description: "RL environments and coding tasks for frontier agents",
  },
  {
    period: "Feb 2025 – Dec 2025",
    role: "Research Software Engineer Intern, ML Infrastructure",
    company: "Fractal Analytics",
    href: "https://fractal.ai",
    description: "ML system for diagnosing sales-forecast anomalies",
  },
  {
    period: "Dec 2022 – Aug 2023",
    role: "Data Systems Intern",
    company: "Terra Drone",
    href: "https://terra-drone.net/global/",
    description: "Automated Google Cloud and SQL reporting pipelines",
  },
];

export const education: Education[] = [
  { period: "2026", school: "UC Berkeley", program: "Division of Data Science" },
  {
    period: "After graduation",
    school: "BlueDot",
    program: "Technical AI Safety Course (completed)",
  },
];

export const projects: Project[] = [
  {
    title: "GeoGenie",
    area: "Spatial AI",
    href: "https://github.com/mid9t/GeoGenie",
    short: "natural-language spatial search",
  },
  {
    title: "RCA-Demo",
    area: "Applied ML",
    href: "https://github.com/mid9t/RCA-Demo",
    short: "root-cause analysis for sales anomalies",
  },
  {
    title: "EEG-based Depression Classification",
    area: "Clinical ML",
    href: withBase("/projects/eeg-based-mdd-classification/"),
    short: "leakage-safe pipeline",
  },
];

/** Date is unknown. Until an ISO date is supplied, the platform is shown in its place. */
export const externalArticles: ExternalArticle[] = [
  {
    title: "Does Density Help Out-of-Scope Detection? Auditing DAEDL on BERT",
    platform: "Medium",
    href: "https://medium.com/data-science-collective/does-density-help-out-of-scope-detection-auditing-daedl-on-bert-04fcdb7ac8d4",
    date: "2026-MM-DD",
  },
];

/** Formal papers. Empty until a real title, author list, and link exist. */
export const publications: Publication[] = [];

/** Topics being written up. These are not submissions and not acceptances. */
export const manuscriptsHeading = "Papers in preparation · targeting ICML";

export const manuscripts: Manuscript[] = [
  { topic: "False discovery rates in automated research", projectSlug: "skeptic" },
  { topic: "Activation-based probing and monitoring", projectSlug: "activation-monitoring" },
];

export function publicationHref(publication: Publication): string {
  return publication.links.pdf ?? publication.links.arxiv ?? publication.links.code ?? "";
}
