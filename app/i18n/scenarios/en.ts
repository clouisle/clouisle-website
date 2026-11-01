import type { ScenariosPageTranslations } from "../types";

export const en: ScenariosPageTranslations = {
  eyebrow: "SCENARIOS",
  title: "Put AI into real work",
  intro:
    "AI earns its place in the work that repeats, not in a demo. Each scenario below is backed by capabilities that already ship, and each ends in something you can measure — not a concept, but a way of working you can deploy and accept.",
  problemLabel: "What it solves",
  howLabel: "How Clouisle does it",
  metricsLabel: "What to measure",
  scenarios: [
    {
      id: "knowledge-qa",
      title: "Internal knowledge Q&A",
      problem:
        "Knowledge is scattered across documents, spreadsheets, and legacy systems, so newcomers ask the same questions and experienced people spend the day searching.",
      how: [
        "Bring PDF, DOCX, XLSX, and Markdown into the knowledge base",
        "Hybrid vector and keyword retrieval with reranking and cited sources",
        "Scope visibility by team and permission",
      ],
      metrics: ["First-contact resolution", "Time to find an answer", "Repeat questions"],
    },
    {
      id: "support-triage",
      title: "Support and ticket triage",
      problem:
        "Tickets pile up on one or two people, answers diverge, and escalation depends on who happens to be online.",
      how: [
        "Agents answer from the knowledge base and tools, with sources",
        "Workflows route by rule, with human approval at key steps",
        "Feishu channel delivery, so notifications reach the right person",
      ],
      metrics: ["First response time", "Auto-resolution rate", "Escalation rate"],
    },
    {
      id: "document-review",
      title: "Document processing and review",
      problem:
        "Contracts, tenders, and reports are compared by hand, a document takes half a day, and omissions surface at the last minute.",
      how: [
        "Parse multiple formats into the knowledge base or a workflow",
        "Run extraction, comparison, and summary scripts in the sandbox",
        "Log human review steps so changes can be traced",
      ],
      metrics: ["Time per document", "Field extraction accuracy", "Rework rate"],
    },
    {
      id: "data-answer",
      title: "Data questions and analysis",
      problem:
        "Business teams queue for numbers, the data team is buried in repeat requests, and definitions rarely match.",
      how: [
        "Read-only tools for PostgreSQL, MySQL, Redis, and MongoDB",
        "Compute and shape results inside the sandbox",
        "Model quotas and permissions follow team roles",
      ],
      metrics: ["Queue time", "Self-service share", "Definition consistency"],
    },
    {
      id: "engineering-ops",
      title: "Engineering and operations",
      problem:
        "Alert handling, change checks, and troubleshooting knowledge live with individuals and disappear when they move on.",
      how: [
        "HTTP and MCP tools connect internal systems",
        "Workflows chain alerts, checks, and approvals",
        "Skills imported from Git keep knowledge next to the code",
      ],
      metrics: ["Mean time to resolve", "Repeated manual steps", "Handover cost"],
    },
    {
      id: "cross-system",
      title: "Cross-system automation",
      problem:
        "The same data is copied between systems by hand, and approvals stall in email and chat.",
      how: [
        "Workflows orchestrate multi-step tasks and human steps",
        "Tools connect internal APIs and databases",
        "Notifications and API keys join your existing systems",
      ],
      metrics: ["Process cycle time", "Manual touchpoints", "Exception rate"],
    },
  ],
  start: {
    title: "How to start",
    steps: [
      {
        title: "Pick one frequent scenario",
        description: "Start with a process that repeats, produces a measurable result, and fails cheaply.",
      },
      {
        title: "Run a small pilot",
        description: "Ship one or two scenarios first and test retrieval quality and workflow design on real questions.",
      },
      {
        title: "Stabilize, then expand",
        description: "Turn what works into templates, then extend to adjacent teams and business lines.",
      },
    ],
  },
  cta: {
    title: "Land these scenarios in your business",
    description: "Scenario Delivery & Support covers selection, the pilot, and rollout, starting from the first scenario.",
    action: "Contact us",
  },
};
