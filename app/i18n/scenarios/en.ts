import type { ScenariosPageTranslations } from "../types";

export const en: ScenariosPageTranslations = {
  eyebrow: "SCENARIOS",
  title: "Team Agents at work",
  intro:
    "From collaborative team knowledge and Workflow + Agent Harness execution to Personal Agents collaborating on each member's behalf, Clouisle embeds AI into everyday team operations. Each scenario can be adapted to your data, systems, and approval requirements, with success measures agreed during a pilot.",
  navigationLabel: "Explore scenarios",
  problemLabel: "Business challenge",
  howLabel: "How it works",
  metricsLabel: "Suggested pilot measures",
  scenarios: [
    {
      id: "knowledge-qa",
      title: "Collaborative team knowledge & Q&A",
      problem: "Handbooks, product specs, meeting notes, and policies are scattered across files and chats, making team knowledge hard to compound and slow to verify.",
      how: [
        "Collect PDF, DOCX, XLSX, Markdown, and Feishu/WeChat material into a shared team knowledge base and memory graph",
        "Use hybrid RAG and reranking to surface relevant material with traceable citations",
        "Manage access to knowledge bases and related resources by team and role",
      ],
      metrics: ["Answer accuracy in sample reviews", "Average time to find an answer", "Repeat questions"],
    },
    {
      id: "support-triage",
      title: "Support and ticket triage",
      problem: "Support teams repeatedly search for information while manual classification and escalation can lead to inconsistent responses.",
      how: [
        "Help agents draft responses using authorized knowledge and tools",
        "Connect ticket systems through APIs or webhooks to route requests and notify handlers",
        "Configure human handoff and review; ticket updates depend on system interfaces and authorization",
      ],
      metrics: ["First response time", "Share of tickets escalated to people", "Response accuracy in sample reviews"],
    },
    {
      id: "document-review",
      title: "Document processing and review",
      problem: "Teams spend time extracting information, checking requirements, and summarizing tenders, reports, and applications.",
      how: [
        "Parse supported documents for use in a knowledge base or workflow",
        "Use models and sandboxed scripts to assist with extraction, comparison, and summaries",
        "Send results to business users for review and add workflow approvals at key steps",
      ],
      metrics: ["Time per document", "Field accuracy in sample reviews", "Review rework count"],
    },
    {
      id: "compliance-review",
      title: "Compliance and risk review",
      problem: "Legal and risk teams must check contracts against policies and review lists while keeping up with changing guidance.",
      how: [
        "Organize authorized policies, contract templates, and review lists as searchable reference material",
        "Assist with extracting clauses, comparing requirements, and identifying items for review",
        "Have legal or risk staff confirm conclusions, with human approvals and audit records as needed",
      ],
      metrics: ["Time for initial review", "Omissions found in sample reviews", "Human review completion rate"],
    },
    {
      id: "data-answer",
      title: "Data questions and analysis",
      problem: "Business teams wait for repeated data requests, while scattered definitions make results harder to verify.",
      how: [
        "Have business teams define metrics and configure read-only tools with appropriate data-source permissions",
        "Connect PostgreSQL, MySQL, Redis, or MongoDB and use the sandbox to calculate and organize results",
        "Have data owners review important results and maintain definitions and access permissions",
      ],
      metrics: ["Average wait for data", "Repeat data requests", "Result accuracy in sample reviews"],
    },
    {
      id: "engineering-ops",
      title: "Engineering knowledge and operations",
      problem: "Documentation, troubleshooting experience, and change processes are scattered, leaving onboarding and incident handoffs dependent on a few people.",
      how: [
        "Organize engineering documentation, runbooks, and troubleshooting records for onboarding and knowledge sharing",
        "Connect existing systems through HTTP, MCP, or webhooks to coordinate alerts, checks, and notifications",
        "Add human approval for critical changes; actions depend on available interfaces and authorization",
      ],
      metrics: ["New hire time to find an answer", "Mean time to resolve incidents", "Repeated manual steps"],
    },
    {
      id: "cross-system",
      title: "Cross-system automation",
      problem: "Processes such as purchase requests move information across systems, with staff manually following up on missing details and approvals.",
      how: [
        "For example, coordinate purchase request checks, missing information, human approval, and notifications",
        "Configure integrations and data transfers using available APIs, webhooks, and permissions",
        "Route exceptions and critical actions to people before continuing according to business rules",
      ],
      metrics: ["Request-to-approval time", "Manual actions per request", "Share returned for missing information"],
    },
    {
      id: "content-generation",
      title: "Business content production",
      problem: "Marketing and business teams repeatedly assemble product information and prepare drafts for different channels.",
      how: [
        "Use authorized product materials and brand guidance as references for draft copy",
        "Generate images or video with configured models and organize steps in a workflow",
        "Have content owners review facts, brand expression, and usage rights before publication",
      ],
      metrics: ["Time to prepare a first draft", "Revision rounds per item", "Review approval rate"],
    },
  ],
  governance: {
    title: "Planning for enterprise rollout",
    items: [
      {
        title: "Data and deployment",
        description: "Choose a deployment environment and model services that fit your data requirements, and define sources, access, and external connections.",
      },
      {
        title: "Access and approvals",
        description: "Design access controls around teams, roles, SSO, and audit capabilities; keep people involved in reviewing critical results and actions.",
      },
      {
        title: "Operations and evaluation",
        description: "Agree on a baseline, measurement definitions, and owners before the pilot; monitor result quality, usage, and model consumption.",
      },
    ],
    link: "Explore security and governance",
  },
  start: {
    title: "How to start",
    steps: [
      {
        title: "Choose a pilot process",
        description: "Select a frequent process with manageable risk, and identify its owners, data sources, and success criteria.",
      },
      {
        title: "Validate with a small group",
        description: "Use real business examples to test knowledge quality, integrations, and human review against the pre-pilot baseline.",
      },
      {
        title: "Refine and expand",
        description: "Adjust workflows and permissions based on the pilot, then agree on operations before expanding to other teams.",
      },
    ],
  },
  cta: {
    title: "Bring AI into your business workflows",
    description: "Explore how Scenario Delivery & Support can help your team identify opportunities, validate a pilot, and roll out what works.",
    action: "Contact us",
  },
};
