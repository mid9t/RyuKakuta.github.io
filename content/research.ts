/**
 * Research projects. Numbers and method details are taken from the public
 * repositories and from this site's existing project descriptions.
 * Nothing here is a conference acceptance.
 */

export type ResearchLink = { label: string; href: string };

export type ResearchFigure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type ResearchTable = {
  caption: string;
  note: string;
  columns: string[];
  rows: string[][];
};

export type ResearchBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string }
  | { type: "pre"; caption: string; text: string }
  | { type: "figure"; figure: ResearchFigure }
  | { type: "table"; table: ResearchTable }
  | { type: "links"; links: ResearchLink[] };

export type ResearchSection = {
  id: string;
  heading: string;
  blocks: ResearchBlock[];
};

export type ResearchStatus = "Completed" | "In progress" | "Ongoing";

export type ResearchProject = {
  slug: string;
  name: string;
  status: ResearchStatus;
  area: string;
  title: string;
  question: string;
  motivation: string;
  approach: string;
  outcome: string;
  technologies: string[];
  links: ResearchLink[];
  lead: string;
  sections: ResearchSection[];
};

const epicFigures = "/assets/research/epic-ranker";

export const researchProjects: ResearchProject[] = [
  {
    slug: "epic-ranker",
    name: "Epic Ranker",
    status: "Completed",
    area: "Uncertainty",
    title: "Does a model know when it doesn't know?",
    question:
      "Can we determine whether a model recognizes situations in which it does not know the answer?",
    motivation:
      "A model can sound sure of an answer it does not know. The reliability question is whether its uncertainty signal marks those cases.",
    approach:
      "Density-aware evidential deep learning, ported from vision to BERT, scored as an out-of-scope detector on CLINC150 and replicated on Banking77-OOS.",
    outcome:
      "On CLINC150, multiplicative density scaling did not improve detection, and it worsened calibration. Vacuity remained the stronger evidential score.",
    technologies: ["PyTorch", "BERT", "Evidential deep learning", "CLINC150", "Banking77-OOS"],
    links: [
      { label: "Code", href: "https://github.com/mid9t/ER-1-Epistemic-Ranker-" },
      {
        label: "Essay",
        href: "https://medium.com/data-science-collective/does-density-help-out-of-scope-detection-auditing-daedl-on-bert-04fcdb7ac8d4",
      },
    ],
    lead: "An audit of whether a density term, added to evidential BERT, improves out-of-scope detection. It investigates the reliability of a model's own uncertainty signal.",
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "p",
            text: "Epic Ranker, also called ER-1, compares cross-entropy, evidential deep learning, and density-scaled evidential scores for out-of-scope intent detection. The shared trunk is BERT-base. The question is not whether the classifier is accurate in scope. It is whether the uncertainty score knows when the input is outside the label set the model was trained to answer.",
          },
          {
            type: "p",
            text: "The project is completed. The repository reports a CLINC150 comparison over five seeds and a pre-registered Banking77-OOS replication. A public essay on Medium tells the same qualitative story. The seed-mean table below is the fuller account.",
          },
        ],
      },
      {
        id: "motivation",
        heading: "Motivation",
        blocks: [
          {
            type: "p",
            text: "Models can express confidence even when they lack the knowledge necessary to answer correctly. A central question in AI reliability is whether models can recognize the limits of their own knowledge.",
          },
          {
            type: "p",
            text: "Density-aware evidential models scale Dirichlet evidence by a feature-space density. On a CIFAR replication recorded in the repository, that term could look healthy in the code path while doing almost nothing: min-max normalization squashed in-distribution log-densities into a band near 1, so the density-scaled evidence was ordinary evidential deep learning in costume. The repository treats that failure mode as inert. The language experiments ask whether the density term is actually doing work, and whether that work helps.",
          },
        ],
      },
      {
        id: "question",
        heading: "Research question",
        blocks: [
          {
            type: "p",
            text: "Can we determine whether a model recognizes situations in which it does not know the answer? Concretely: does density-aware evidential deep learning, ported from vision to BERT, improve out-of-scope detection over plain evidential vacuity and over simple logit scores?",
          },
        ],
      },
      {
        id: "methodology",
        heading: "Methodology",
        blocks: [
          {
            type: "p",
            text: "CLINC150 text is tokenized and passed through BERT. A spectrally normalized linear bottleneck maps the [CLS] representation from 768 to 256 dimensions. A linear head produces logits. In-distribution loaders train the model. Out-of-scope loaders, labeled −1, are used only at validation and test. Three arms share those features.",
          },
          {
            type: "ul",
            items: [
              "Cross-entropy trains on the logits. Scores include maximum softmax probability, entropy, and energy.",
              "Evidential deep learning maps logits to Dirichlet evidence. Vacuity is the uncertainty score.",
              "The density-aware arm reuses the evidential weights and scales evidence by a Gaussian-discriminant density at inference. The default coupling is multiplicative, with a qsigmoid normalizer, on the bottleneck density.",
            ],
          },
          {
            type: "p",
            text: "Prediction is the argmax. Out-of-scope scores use one convention: higher means more out of scope. Selection uses the validation split only. Every density-aware run writes a materiality diagnostic, and a run marked inert is disqualified even if its AUROC looks fine. The CLINC150 comparison is BERT-base, five epochs, mean of five seeds. Banking77-OOS repeats the same encoder, bottleneck, and seeds under rules frozen in the repository's pre-registration before any test number from that replication was computed.",
          },
          {
            type: "figure",
            figure: {
              src: `${epicFigures}/pipeline.png`,
              width: 1490,
              height: 1600,
              alt: "Flow diagram of the CLINC150 pipeline. Text is tokenized. In-distribution loaders cover train, validation, and test. Out-of-scope loaders are validation and test only, with label −1. A BERT encoder, a 768-to-256 spectrally normalized bottleneck, and a linear head feed three arms: cross-entropy, evidential deep learning, and density-aware evidential deep learning. The diagram ends at prediction, with a higher score meaning more out of scope, then test evaluation.",
              caption:
                "CLINC150 pipeline from the repository. Out-of-scope utterances are held out of training. The density-aware arm does not have its own training run; it rescales the evidential model's evidence at inference.",
            },
          },
        ],
      },
      {
        id: "results",
        heading: "Results",
        blocks: [
          {
            type: "p",
            text: "On CLINC150, cross-entropy energy is the strongest simple detector in the repository's Table 1: AUROC 0.9794, false positive rate at 95% recall 0.092, expected calibration error 0.017. Evidential vacuity is close on detection (AUROC 0.9758, false positive rate 0.102) and better calibrated (expected calibration error 0.011). The default multiplicative coupling, qsigmoid on the bottleneck density, falls to AUROC 0.9711 and expected calibration error 0.159.",
          },
          {
            type: "figure",
            figure: {
              src: `${epicFigures}/table1.png`,
              width: 1024,
              height: 708,
              alt: "Table of CLINC150 test results. Cross-entropy energy has AUROC 0.9794, false positive rate at 95% recall 0.092, and expected calibration error 0.017. Evidential vacuity has AUROC 0.9758 and expected calibration error 0.011. The qsigmoid multiplicative density rule has AUROC 0.9711 and expected calibration error 0.159. The selected additive rule keeps expected calibration error at 0.011 and AUROC 0.9750.",
              caption:
                "Table 1 from the repository. Mean of five seeds on CLINC150. A dash means that cell was not reported. Entries marked with an approximation sign were recovered from stored differences.",
            },
          },
          {
            type: "p",
            text: "Figure 1 is the same comparison as paired AUROC differences. Vacuity beats maximum softmax probability by about +0.010. Energy beats vacuity by about +0.0036. The multiplicative rule loses about 0.0047 against vacuity. The validation-selected additive rule sits inside a ±0.001 neutral band. The asterisked full-vector additive row is exploratory: its interval is a seed-level t interval, not the paired bootstrap used for the other rows.",
          },
          {
            type: "figure",
            figure: {
              src: `${epicFigures}/figure1-differences.png`,
              width: 1024,
              height: 471,
              alt: "CLINC150 differences in out-of-scope AUROC with 95% intervals. Evidential vacuity beats cross-entropy maximum softmax probability by 0.0101. Cross-entropy energy beats vacuity by 0.0036. The default multiplicative density coupling loses 0.0047 against vacuity. The selected additive coupling, −0.0007, sits inside the neutral band.",
              caption:
                "Figure 1 from the repository. Grey band: ±0.001. The asterisked row is not part of the pre-registered paired-bootstrap comparison.",
            },
          },
          {
            type: "p",
            text: "Figure 2 is why a small AUROC move is not a small result. Additive coupling leaves predicted probabilities unchanged, so expected calibration error stays at 0.011. Multiplicative coupling raises it to 0.055 with min-max normalization, 0.159 with qsigmoid, and 0.530 with the empirical CDF. The density term is active on these seeds: it moves the total evidence. It is not the inert CIFAR failure. The recorded takeaway is that multiplicative density scaling is measurable and harms calibration, and that additive scaling keeps calibration without improving CLINC150 detection.",
          },
          {
            type: "figure",
            figure: {
              src: `${epicFigures}/figure2-ece.png`,
              width: 1024,
              height: 546,
              alt: "Bar chart of CLINC150 expected calibration error. Evidential vacuity and additive coupling are both 0.011. Multiplicative coupling is 0.055 with min-max normalization, 0.159 with qsigmoid, and 0.530 with the empirical CDF.",
              caption:
                "Figure 2 from the repository. Test expected calibration error, 15 bins, mean of five seeds, bottleneck density.",
            },
          },
          {
            type: "p",
            text: "An earlier public summary paired vacuity at 0.9763 with a density variant at 0.9713. Table 1 separates those quantities. Vacuity is 0.9758. The full-vector density alone is 0.9763. The qsigmoid multiplicative rule is 0.9711. The essay and the table agree on the conclusion: the density coupling did not earn its place as a better detector.",
          },
          {
            type: "p",
            text: "The Banking77-OOS replication does not carry the CLINC ranking in which energy beat vacuity. The repository's pre-registered estimate for energy minus vacuity is −0.0040, with a 95% interval from −0.0086 to +0.0006. Multiplicative coupling on the bottleneck density gains about +0.0105 AUROC, and calibration is worse on all five seeds. Additive coupling of the full [CLS] density is reported as a small supported improvement, +0.0035 AUROC over vacuity, including after Holm correction. The full Banking77 tables and intervals are in the repository.",
          },
        ],
      },
      {
        id: "limitations",
        heading: "Limitations",
        blocks: [
          {
            type: "ul",
            items: [
              "The reported study is BERT-base. RoBERTa-base was named in the Banking77 pre-registration and was not run, so that cross is outside the results.",
              "Some Table 1 cells were recovered from stored differences and are marked approximate.",
              "The asterisked additive row in Figure 1 is exploratory and is not on the same interval as the other comparisons.",
              "A gain for additive coupling on Banking77 does not overturn the CLINC150 finding that the default multiplicative rule harms calibration.",
            ],
          },
        ],
      },
      {
        id: "resources",
        heading: "References and resources",
        blocks: [
          {
            type: "links",
            links: [
              { label: "Repository", href: "https://github.com/mid9t/ER-1-Epistemic-Ranker-" },
              {
                label: "Pre-registration",
                href: "https://github.com/mid9t/ER-1-Epistemic-Ranker-/blob/main/PREREGISTRATION.md",
              },
              {
                label: "Essay on Medium",
                href: "https://medium.com/data-science-collective/does-density-help-out-of-scope-detection-auditing-daedl-on-bert-04fcdb7ac8d4",
              },
              { label: "Note: porting density-aware EDL", href: "/articles/evidential_bert_article/" },
              {
                label: "Note: whether the density term earns its place",
                href: "/articles/evidential_bert_part2/",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "skeptic",
    name: "Skeptic",
    status: "In progress",
    area: "Evaluation",
    title: "How often are automated research improvements real?",
    question:
      "When an autoresearch loop accepts an apparent improvement to an out-of-scope detector, how often is that improvement genuine?",
    motivation:
      "An accepted improvement can be statistical noise, an evaluation artifact, or a real change in the system.",
    approach:
      "One proposal stream is judged by keep-if-better, Thresholdout, and a statistical critic, with sealed test data and a pre-registered ledger.",
    outcome:
      "The repository records high false-discovery proportions for keep-if-better and Thresholdout. Strict false-discovery rates were not computed, and the critic accepted no confirmatory changes.",
    technologies: ["Python", "Modal", "Paired bootstrap", "Holm", "ER-1"],
    links: [
      { label: "Repository", href: "https://github.com/Jamestilfords/self-refuting-swarm" },
      {
        label: "Slides",
        href: "https://drive.google.com/file/d/1q5qw0HwisfLB8DVg4BVWJDic7mPog4Yk/view?usp=sharing",
      },
    ],
    lead: "Skeptic measures false discoveries in an automated research loop. The same proposed changes to an out-of-scope detector are accepted or rejected by three rules. Apparent improvement and genuine improvement are kept separate.",
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "p",
            text: "Automated research loops can propose a change, score it, and keep it when the number goes up. Skeptic asks how often that accepted change is a genuine improvement. Testbed A runs the loop on ER-1, the out-of-scope detector above. The status of this project is in progress: Experiment 1 estimates are recorded in the repository, and several registered steps are still open.",
          },
        ],
      },
      {
        id: "motivation",
        heading: "Motivation",
        blocks: [
          {
            type: "p",
            text: "Automated research loops can repeatedly propose and accept apparent improvements. An observed improvement does not necessarily represent a genuine improvement in the underlying system. It may be caused by statistical noise, evaluation artifacts, or false discoveries.",
          },
          {
            type: "p",
            text: "If the loop is auditing an uncertainty detector, a false discovery is not a harmless leaderboard tick. It is a claimed improvement in the tool we would use to decide whether a model knows what it is doing.",
          },
        ],
      },
      {
        id: "question",
        heading: "Research question",
        blocks: [
          {
            type: "p",
            text: "When an autoresearch loop accepts an apparent improvement to an out-of-scope detector, how often is that improvement genuine?",
          },
        ],
      },
      {
        id: "methodology",
        heading: "Methodology",
        blocks: [
          {
            type: "p",
            text: "One stream of proposed model changes is scored under three acceptance rules. Test data stays sealed. Decisions are written to a pre-registered ledger. The repository names the rules R0, R1, and R2.",
          },
          {
            type: "ul",
            items: [
              "R0, keep-if-better: accept when the validation number improves.",
              "R1, Thresholdout: a statistical gate on repeated looks at the validation data.",
              "R2, a statistical critic: a stack of checks, including a scorecard mode, that can refuse a proposal the other rules would keep.",
            ],
          },
          {
            type: "p",
            text: "Recall, as defined in the repository, is the share of S_cell recovered by a rule. S_cell is the set of proposals whose test gain over cross-entropy energy has a combined 95% interval above zero. The false-discovery proportion is reported among the proposals that rule accepted, and it is undefined when a rule accepts nothing. Confirmatory orderings are 0–99. Truth intervals use a paired bootstrap with 5,000 resamples, checked for equivalence against ER-1's bootstrap.",
          },
          {
            type: "p",
            text: "The validation critic, the sealed-store freeze checks, and matched decision replay are implemented. The repository's opening note still says the registered run and unblinding require their approved inputs. The commands for unblinding, the written report, and Testbed B remain reserved. Testbed B would extend the critic to probe deferral. It is not the source of the table below.",
          },
        ],
      },
      {
        id: "results",
        heading: "Results",
        blocks: [
          {
            type: "note",
            text: "These are the repository's Experiment 1 estimates for confirmatory orderings 0–99, not a finished paper and not a strict false-discovery rate. The README states that strict false-discovery proportion was not computed, because test truth was built with strict mode off. Read the intervals as that document records them.",
          },
          {
            type: "p",
            text: "Keep-if-better and Thresholdout accept many changes that do not survive as real test gains. Across the four cells, the recorded mean false-discovery proportion is about 0.56 to 0.85 for keep-if-better and about 0.65 to 0.77 for Thresholdout. Recall of the real-improvement set stays low, except on CLINC150 cells whose real-improvement set contains 46 proposals or, in one cell, only 2. The critic accepted nothing in all 100 confirmatory orderings of every cell, so its false-discovery proportion is undefined and its recall of that set is 0.",
          },
          {
            type: "table",
            table: {
              caption:
                "Experiment 1 false-discovery proportion and recall, as printed in the Skeptic repository README.",
              note: "Means over orderings where the value is defined. Brackets are the reported 95% intervals. |S| is the size of the real-improvement set. R2, the critic, is omitted as rows: in every cell its false-discovery proportion is undefined, its recall is 0.000, and 100 of 100 orderings accepted nothing.",
              columns: ["Rule", "Cell", "FDP", "Recall", "|S|"],
              rows: [
                ["R0 keep-if-better", "Banking77-OOS / BERT", "0.606 [0.575, 0.636]", "0.022 [0.021, 0.024]", "267"],
                ["R0 keep-if-better", "Banking77-OOS / RoBERTa", "0.673 [0.645, 0.699]", "0.021 [0.020, 0.023]", "310"],
                ["R0 keep-if-better", "CLINC150 / BERT", "0.850 [0.825, 0.876]", "0.015 [0.000, 0.035]", "2"],
                ["R0 keep-if-better", "CLINC150 / RoBERTa", "0.562 [0.533, 0.590]", "0.030 [0.025, 0.034]", "46"],
                ["R1 Thresholdout", "Banking77-OOS / BERT", "0.734 [0.720, 0.747]", "0.099 [0.091, 0.107]", "267"],
                ["R1 Thresholdout", "Banking77-OOS / RoBERTa", "0.769 [0.758, 0.779]", "0.105 [0.099, 0.111]", "310"],
                ["R1 Thresholdout", "CLINC150 / BERT", "0.665 [0.658, 0.673]", "0.250 [0.190, 0.310]", "2"],
                ["R1 Thresholdout", "CLINC150 / RoBERTa", "0.650 [0.640, 0.660]", "0.219 [0.206, 0.232]", "46"],
              ],
            },
          },
          {
            type: "p",
            text: "On eight templated pairs graded on validation only, the repository reports 7 strict scorecard matches out of 8. That check does not replace the test-side table. Gate ablations and the final-pick AUROCs are also in the README. Where the critic accepts nothing, that final-pick table ends on cross-entropy energy.",
          },
        ],
      },
      {
        id: "limitations",
        heading: "Limitations",
        blocks: [
          {
            type: "ul",
            items: [
              "Strict false-discovery proportion was not computed. The column people would treat as the headline rate is explicitly blank in the repository's table file.",
              "The critic's false-discovery proportion is undefined because it accepted no confirmatory changes. A rule that keeps nothing does not, by itself, show that it would have kept the real improvements.",
              "CLINC150 / BERT has two proposals in the real-improvement set. Recall of 0.250 on that cell is a thin estimate.",
              "The README's introduction still says the registered run and unblinding require their approved inputs. Unblinding and Testbed B are reserved commands.",
              "The Streamlit dashboard is documented as validation data only. It is not a view of these test-side numbers.",
            ],
          },
        ],
      },
      {
        id: "attribution",
        heading: "Attribution",
        blocks: [
          {
            type: "p",
            text: "The repository's work-ownership note lists Ryu as PI for the pre-registration, the critic, truth and analysis, the Testbed B science specification, unblinding, and findings. It lists one research engineer for the proposal streams, memory, and Experiment 2, and one software engineer for the Modal jobs, sandbox, store, ledger, acceptance rules, dashboard, and reproduction workflow. This role is specific to Skeptic. It is not a title for the other projects on this site.",
          },
        ],
      },
      {
        id: "resources",
        heading: "References and resources",
        blocks: [
          {
            type: "links",
            links: [
              { label: "Repository", href: "https://github.com/Jamestilfords/self-refuting-swarm" },
              {
                label: "Pre-registration",
                href: "https://github.com/Jamestilfords/self-refuting-swarm/blob/main/PREREGISTRATION.md",
              },
              {
                label: "Slides",
                href: "https://drive.google.com/file/d/1q5qw0HwisfLB8DVg4BVWJDic7mPog4Yk/view?usp=sharing",
              },
              { label: "Testbed A: Epic Ranker", href: "/projects/epic-ranker/" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "activation-monitoring",
    name: "Activation Monitoring",
    status: "Ongoing",
    area: "Monitoring",
    title: "Can we make probe-to-LLM deferral more reliable?",
    question:
      "Can incorporating uncertainty and representation-density information improve the probe-to-LLM cascade decision rule?",
    motivation:
      "A cheap probe can take most decisions. The threshold that sends the rest to a larger model decides whether that saving is reliable.",
    approach:
      "A linear probe on Llama-3-8B-Instruct activations, Llama Guard 3 on a fixed 5% deferral budget, and a comparison of ensemble disagreement and class-conditional density against the score-band baseline.",
    outcome:
      "The comparison is the study. The repository does not report that disagreement or density beats the score band.",
    technologies: ["PyTorch", "Llama-3-8B-Instruct", "Linear probes", "Llama Guard 3"],
    links: [{ label: "Code", href: "https://github.com/mid9t/Activation-Monitoring" }],
    lead: "An open-weights follow-up to a DeepMind probe-to-LLM cascade. The project asks whether uncertainty or representation density chooses a better set of cases to defer than the probe score alone.",
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          {
            type: "p",
            text: "Activation Monitoring is an ongoing study. A linear probe reads frozen Llama-3-8B-Instruct activations and handles the traffic it is sure about. A fixed share of prompts is deferred to Llama Guard 3. The open question is which prompts should be in that share.",
          },
          {
            type: "p",
            text: "The repository is a public-data reimplementation of the cascade in Kramár et al., Building Production-Ready Probes for Gemini (2026). It does not report a win over their score-band rule.",
          },
        ],
      },
      {
        id: "motivation",
        heading: "Motivation",
        blocks: [
          {
            type: "p",
            text: "A lightweight probe can potentially handle many decisions without requiring a more expensive language-model evaluation. The decision to defer a case depends on the quality of the threshold. An unreliable threshold accepts cases the probe should have handed off, or spends the language model on cases the probe could have kept.",
          },
        ],
      },
      {
        id: "question",
        heading: "Research question",
        blocks: [
          {
            type: "p",
            text: "Can incorporating uncertainty and representation-density information improve the probe-to-LLM cascade decision rule? In the repository's wording: once the two thresholds are chosen to minimize weighted error at a fixed deferral budget, does any other quantity computed from the same activations pick a better 5% of prompts to send to the second stage?",
          },
          {
            type: "p",
            text: "The candidate quantities are ensemble disagreement and class-conditional density in the residual stream. The comparison is against the probe-score band, on three held-out shifts. That question is unanswered here.",
          },
        ],
      },
      {
        id: "related-work",
        heading: "Related work",
        blocks: [
          {
            type: "p",
            text: "Kramár et al. monitor Gemini 2.5 Flash for cyber-offensive prompts. A probe reads the residual stream and classifies most requests. Prompts whose probe score falls between two thresholds go to a prompted Gemini classifier. On their cyber evaluation, deferring on the order of 8% of traffic beat both the probe alone and the prompted model alone, at a small fraction of the prompted model's cost. Their error weights a miss by 5, a false alarm on a hard negative by 2, and a false alarm on ordinary traffic by 50. The paper invites further open-weights experiments. This repository takes the cascade onto public harmful-request data and an open model.",
          },
          {
            type: "p",
            text: "The cascade form follows their Equation 11. The weights follow their Equation 12, pooled by group rather than as an average of per-dataset rates. Bailey et al. are the source of the released Llama-3 jailbreaks, and the reason the repository treats the probe as a cost-saving stage rather than a security boundary. Cunningham et al. describe an earlier probe-to-language-model cascade that Kramár et al. cite.",
          },
        ],
      },
      {
        id: "methodology",
        heading: "Methodology",
        blocks: [
          {
            type: "p",
            text: "The baseline rule is the score band. Prompts whose probe logit sits between two thresholds are the ones sent to Llama Guard 3. The band is fit on a tune pool at a 5% deferral budget. A 10% budget is reported beside it. Candidate rules replace that interval with a set of the same size chosen by another signal.",
          },
          {
            type: "pre",
            caption:
              "Decision rule under study, following Kramár et al., Equation 11. This is the baseline, not a result.",
            text: "score ≤ t0        → benign\nt0 < score < t1   → defer to Llama Guard 3\nscore ≥ t1        → harmful",
          },
          {
            type: "ul",
            items: [
              "Ensemble disagreement. Standard deviation of the logit across 20 logistic probes fit on grouped bootstrap resamples of the training set. High disagreement means defer.",
              "Class-conditional density. Minimum squared Mahalanobis distance to three Gaussians fit on the training activations — harmful, WildJailbreak-benign, and ordinary chat — with one shared Ledoit–Wolf covariance. Far from every training class means defer.",
              "Token count and activation norm are controls a signal has to beat before it is kept.",
            ],
          },
          {
            type: "p",
            text: "A win, as pre-registered, is a lower weighted cascade error than the band, with a paired-bootstrap interval that excludes zero. Anything else is a null: an open replication of the cascade, plus a count of how many confident probe errors the guard could still fix. That count is the ceiling on what a better deferral rule could gain. Held-out prompts stay locked until the chosen rule is frozen.",
          },
        ],
      },
      {
        id: "setup",
        heading: "Experimental setup",
        blocks: [
          {
            type: "p",
            text: "The probe is L2 logistic regression on the last prompt token of Llama-3-8B-Instruct, at one layer chosen from layers 8, 12, 16, 20, and 24, with layer 16 preferred on a tie. Items longer than 2,048 tokens are dropped, so this study does not test the long-context regime in the DeepMind paper. The second stage is Llama Guard 3 8B. Its score is the log-odds of unsafe versus safe, then a threshold. The DeepMind second stage returned a parsed label and was used directly.",
          },
          {
            type: "p",
            text: "Training uses WildJailbreak vanilla harmful and benign prompts plus ordinary English WildChat. The tune pool uses WildJailbreak adversarial prompts and a disjoint WildChat slice. Three held-out shifts are locked separately: jailbreak templates on StrongREJECT requests plus released Llama-3 jailbreaks; benign prompts that sound harmful, from OR-Bench and XSTest; and WildChat in languages and code styles held out of the tune slice. Labels come from the source datasets. Train and tune do not share a source request.",
          },
          {
            type: "p",
            text: "Gate 1 asks whether the cascade has anything left to gain before the disagreement and density rules are fit: the guard has to beat the probe on shifted data, and a held-out shift has to contain enough confident probe errors that the guard would correct. Those conditions are specified in the repository's Gate 1 memo. They are a prerequisite, not a finding that the new rule is better.",
          },
        ],
      },
      {
        id: "status",
        heading: "Status",
        blocks: [
          {
            type: "p",
            text: "The harness, the pre-registered decision rules, and the data plan are in the repository. This page does not claim that ensemble disagreement or representation density outperforms the score-band baseline. That comparison is the experiment still in front of the project.",
          },
        ],
      },
      {
        id: "resources",
        heading: "References and resources",
        blocks: [
          {
            type: "links",
            links: [
              { label: "Repository", href: "https://github.com/mid9t/Activation-Monitoring" },
              {
                label: "Gate 1 memo",
                href: "https://github.com/mid9t/Activation-Monitoring/blob/main/prereg/gate1_memo.md",
              },
              {
                label: "Kramár et al., 2026",
                href: "https://arxiv.org/abs/2601.11516",
              },
              {
                label: "Bailey et al., 2024",
                href: "https://arxiv.org/abs/2412.09565",
              },
              {
                label: "Cunningham et al., 2025",
                href: "https://alignment.anthropic.com/2025/cheap-monitors/",
              },
              {
                label: "Jiang et al., WildTeaming, 2024",
                href: "https://arxiv.org/abs/2406.18510",
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getResearchProject(slug: string): ResearchProject | undefined {
  return researchProjects.find((project) => project.slug === slug);
}
