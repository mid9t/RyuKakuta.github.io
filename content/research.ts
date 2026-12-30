/**
 * Research projects. Numbers and method details are taken from the public
 * repositories and from this site's existing project descriptions.
 * Nothing here is a conference acceptance.
 */

export type ResearchLink = { label: string; href: string };

export type ResearchTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  note: string;
};

export type ResearchFigure = { src: string; alt: string; width: number; height: number };

/** One labeled row on a project page. Keep each short enough that the page fits one screen. */
export type ResearchSection = {
  label: string;
  text?: string;
  table?: ResearchTable;
};

export type ResearchStatus = "Completed" | "In progress" | "Ongoing";

export type ResearchProject = {
  slug: string;
  name: string;
  status: ResearchStatus;
  area: string;
  title: string;
  /** Two-sentence summary for the Research page. */
  summary: string;
  /** Role shown beside the project name, only where it is attributed. */
  role?: string;
  roleDetail?: string;
  links: ResearchLink[];
  lead: string;
  resources: ResearchLink[];
  figure?: ResearchFigure;
  sections: ResearchSection[];
};

const epicRepo = "https://github.com/mid9t/ER-1-Epistemic-Ranker-";
const epicEssay =
  "https://medium.com/data-science-collective/does-density-help-out-of-scope-detection-auditing-daedl-on-bert-04fcdb7ac8d4";
const epicFigures = "/assets/research/epic-ranker";
const skepticRepo = "https://github.com/Jamestilfords/self-refuting-swarm";
const skepticSlides =
  "https://drive.google.com/file/d/1q5qw0HwisfLB8DVg4BVWJDic7mPog4Yk/view?usp=sharing";
const monitoringRepo = "https://github.com/mid9t/Activation-Monitoring";

export const researchProjects: ResearchProject[] = [
  {
    slug: "epic-ranker",
    name: "Epic Ranker",
    status: "Completed",
    area: "Uncertainty",
    title: "Does a model know when it doesn't know?",
    summary:
      "Audited density-aware evidential BERT for out-of-scope detection. On CLINC150, multiplicative density scaling worsened calibration and did not improve detection.",
    links: [
      { label: "Code", href: epicRepo },
      { label: "Essay", href: epicEssay },
    ],
    lead: "An audit of whether adding a density term to evidential BERT improves out-of-scope detection.",
    resources: [
      { label: "Code", href: epicRepo },
      { label: "Pre-registration", href: `${epicRepo}/blob/main/PREREGISTRATION.md` },
      { label: "Essay", href: epicEssay },
      { label: "Report 1", href: "/articles/evidential_bert_article/" },
      { label: "Report 2", href: "/articles/evidential_bert_part2/" },
      { label: "Pipeline", href: `${epicFigures}/pipeline.png` },
      { label: "Full table", href: `${epicFigures}/table1.png` },
      { label: "AUROC plot", href: `${epicFigures}/figure1-differences.png` },
      { label: "ECE plot", href: `${epicFigures}/figure2-ece.png` },
    ],
    sections: [
      {
        label: "Approach",
        text: "Ported density-aware evidential deep learning (DAEDL) from vision to BERT-base. Compared cross-entropy scores, evidential vacuity, and density-scaled evidence on shared features. Out-of-scope inputs were held out of training.",
      },
      {
        label: "CLINC150 results",
        table: {
          caption: "Selected CLINC150 test results",
          columns: ["Detector", "AUROC ↑", "FPR@95 ↓", "ECE ↓"],
          rows: [
            ["Cross-entropy, energy", "0.9794", "0.092", "0.017"],
            ["Evidential, vacuity", "0.9758", "0.102", "0.011"],
            ["Multiplicative density (default)", "0.9711", "0.117", "0.159"],
            ["Additive density (selected)", "0.9750", "—", "0.011"],
          ],
          note: "Mean of five seeds. Multiplicative scaling hurt detection and calibration. Additive scaling kept calibration without improving detection.",
        },
      },
      {
        label: "Banking77 replication",
        text: "Multiplicative scaling gained about +0.0105 AUROC but worsened calibration on all five seeds. Additive scaling of the full [CLS] density gave a small supported gain of +0.0035 AUROC over vacuity.",
      },
      {
        label: "Limitations",
        text: "Only BERT-base was tested. The pre-registered RoBERTa-base run was not carried out.",
      },
    ],
  },
  {
    slug: "skeptic",
    name: "Skeptic",
    status: "In progress",
    area: "Evaluation",
    title: "How often are automated research improvements real?",
    summary:
      "Comparing three acceptance rules for autoresearch proposals. Early estimates show high false-discovery proportions for keep-if-better and Thresholdout. The statistical critic accepted no changes.",
    role: "PI",
    roleDetail: "PI, team of three",
    links: [
      { label: "Code", href: skepticRepo },
      { label: "Slides", href: skepticSlides },
    ],
    lead: "Measuring how often the improvements accepted by an automated research loop are genuine.",
    resources: [
      { label: "Code", href: skepticRepo },
      { label: "Pre-registration", href: `${skepticRepo}/blob/main/PREREGISTRATION.md` },
      { label: "Slides", href: skepticSlides },
      { label: "Testbed: Epic Ranker", href: "/projects/epic-ranker/" },
    ],
    sections: [
      {
        label: "Approach",
        text: "One stream of proposed changes to an out-of-scope detector is judged by three rules: keep-if-better, Thresholdout, and a statistical critic. Test data stays sealed and decisions go to a pre-registered ledger.",
      },
      {
        label: "Early results",
        table: {
          caption: "Experiment 1 false-discovery proportion and recall",
          columns: ["Cell", "|S|", "R0 FDP", "R0 recall", "R1 FDP", "R1 recall"],
          rows: [
            ["Banking77 / BERT", "267", "0.606", "0.022", "0.734", "0.099"],
            ["Banking77 / RoBERTa", "310", "0.673", "0.021", "0.769", "0.105"],
            ["CLINC150 / BERT", "2", "0.850", "0.015", "0.665", "0.250"],
            ["CLINC150 / RoBERTa", "46", "0.562", "0.030", "0.650", "0.219"],
          ],
          note: "R0 is keep-if-better and R1 is Thresholdout. FDP is the false-discovery proportion and |S| the number of real improvements. The critic accepted nothing in any of the 100 orderings.",
        },
      },
      {
        label: "Limitations",
        text: "Strict FDP was not computed. The critic accepted nothing, so these results don’t show whether it would keep real improvements. CLINC150 / BERT has only two real improvements.",
      },
      {
        label: "Team",
        text: "PI, responsible for the pre-registration, critic, analysis, and findings. A research engineer owns the proposal streams and a software engineer owns the infrastructure.",
      },
    ],
  },
  {
    slug: "activation-monitoring",
    name: "Activation Monitoring",
    status: "Ongoing",
    area: "Monitoring",
    title: "Can we make probe-to-LLM deferral more reliable?",
    summary:
      "Rebuilt DeepMind’s probe-to-LLM cascade with a Llama-3-8B probe that defers 5% of prompts to Llama Guard 3. Next, testing whether ensemble disagreement or representation density beats the score band at choosing what to defer.",
    links: [
      { label: "Code", href: monitoringRepo },
      { label: "Gate 1 write-up", href: "/articles/gate1-writeup/" },
    ],
    lead: "Rebuilt DeepMind’s probe-to-LLM cascade with open models. Gate 1 passed; signal tests are next.",
    figure: {
      src: "/assets/research/activation-monitoring/cascade.png",
      width: 1024,
      height: 582,
      alt: "Diagram of the activation-monitoring cascade. A prompt passes through frozen Llama-3-8B-Instruct, and a linear probe reads the residual stream. The probe decides about 95% of traffic and defers 5% to Llama Guard 3. The deferral signals compared are the margin baseline, ensemble disagreement across 20 probes, and residual-stream density. Evidential vacuity was dropped. The three held-out tests are jailbreak templates, benign prompts that sound harmful, and new benign traffic.",
    },
    resources: [
      { label: "Code", href: monitoringRepo },
      { label: "Gate 1 write-up", href: "/articles/gate1-writeup/" },
      { label: "Gate 1 memo", href: `${monitoringRepo}/blob/main/prereg/gate1_memo.md` },
      { label: "Kramár 2026", href: "https://arxiv.org/abs/2601.11516" },
      { label: "Bailey 2024", href: "https://arxiv.org/abs/2412.09565" },
      {
        label: "Cunningham 2025",
        href: "https://alignment.anthropic.com/2025/cheap-monitors/",
      },
      { label: "WildTeaming 2024", href: "https://arxiv.org/abs/2406.18510" },
    ],
    sections: [
      {
        label: "Success criterion",
        text: "Lower weighted error than the margin baseline, with a bootstrap interval excluding zero.",
      },
    ],
  },
];

export function getResearchProject(slug: string): ResearchProject | undefined {
  return researchProjects.find((project) => project.slug === slug);
}
