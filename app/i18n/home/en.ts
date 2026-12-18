import type { HomeTranslations } from "../types";

export const en: HomeTranslations = {
  nav: {
    features: "What's New",
    security: "Security",
    scenarios: "Scenarios",
    docs: "Docs",
  },
  mobile: {
    download: "Contact us",
  },
  hero: {
    tagline: "Team Agent for collaborative work",
    download: "Book a demo",
    watchVideo: "Watch the video",
  },
  useCases: {
    title: "Beyond solo chat.\nBuilt for Team Agents.",
    cases: [
      {
        title: "Workflow + Agent Harness.",
        description:
          "Move past chat-only demos: pair visual Workflows with an Agent Harness—isolated sandboxes, Skills, MCP tools, and human approvals that deliver real work.",
      },
      {
        title: "Team knowledge & Memory.",
        description:
          "Turn scattered docs, sheets, and Feishu or WeChat threads into shared knowledge and Memory—with Agentic RAG and traceable citations anyone can trust.",
      },
      {
        title: "A Personal Agent on your behalf.",
        description:
          "Every member gets a Personal Agent grounded in their own context and Memory—handling daily tasks and representing them in team handoffs and collaboration.",
      },
    ],
  },
  features: {
    title: "Built for how teams collaborate",
    items: [
      {
        label: "Agent Harness",
        title:
          "Isolated sandboxes, SKILL.md execution, and human approvals let agents run scripts, process files, and deliver real artifacts—not just text.",
      },
      {
        label: "Team Knowledge",
        title:
          "Capture docs, Feishu, and WeChat threads into shared knowledge with Agentic RAG, reranking, and Memory so team context never goes stale.",
      },
      {
        label: "Models",
        title:
          "Manage local and cloud models, defaults, and team token quotas in one place—switch models per task without rebuilding your workflows.",
      },
      {
        label: "MCP & Tools",
        title:
          "Connect built-in tools, HTTP APIs, read-only databases, MCP servers, and Skills so agents act directly inside your existing business systems.",
      },
      {
        label: "Workflow",
        title:
          "Turn proven processes into repeatable visual flows—composing agents, sub-workflows, branches, and approval gates triggered by schedules or webhooks.",
      },
      {
        label: "Team & Personal Agent",
        title:
          "Replace unmanaged shadow AI: keep personal Memory and your Personal Agent private by default, collaborating across teams under RBAC, SSO, and audit logs.",
      },
    ],
    inClouisle: "in Clouisle",
  },
  privacy: {
    title: "Data stays in your domain. Decisions stay with you.",
    description1:
      "Deploy Clouisle on your own servers, private cloud, or Kubernetes cluster, and decide where data is stored, which models are used, which tools are connected, and who can access them. Agents, knowledge bases, and workflows run inside infrastructure you control; whether to connect external models or services is entirely your call.",
    description2:
      "Clouisle gives teams the guardrails they need, like SSO, RBAC, API key management, and audit logs, so AI runs within your organization's permissions, network boundaries, and compliance requirements.",
    learnMore: "Learn how Clouisle protects your data",
    toggles: ["Private deployment", "Network isolation", "Single sign-on", "Role-based access", "Audit logs"],
    on: "On",
    off: "Off",
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    title: "Everything you need to know about Clouisle",
    description:
      "From product scope and deployment architecture to models, knowledge, collaboration, and commercial support, see how Clouisle fits different teams.",
    items: [
      {
        question: "What is Clouisle, and how is it different from chat tools or basic workflow builders?",
        answer:
          "Individual AI tools boost personal speed, yet leave team knowledge fragmented, shadow AI ungoverned, and workflows stuck at chat-only demos. Clouisle is an open-source Team Agent platform for collaborative work—combining visual Workflows and a controllable Agent Harness (sandboxed execution, Skills, MCP, approvals), shared team knowledge with Memory, and a Personal Agent for every member inside self-hosted security boundaries.",
      },
      {
        question: "How can Clouisle be deployed, and does it scale natively across nodes?",
        answer:
          "Clouisle can run on your own servers, in a local data center, private cloud, or Kubernetes cluster, and can expand compute and execution capacity across multi-node environments as traffic, task volume, and model-service load grow. High availability, node count, storage, and GPU planning should be evaluated against your existing infrastructure and business scale.",
      },
      {
        question: "Can sensitive data stay entirely inside a private or air-gapped network?",
        answer:
          "Yes. With local models, embedding models, and a local vector database, Clouisle can run without a public internet connection in private or air-gapped environments. Requests leave your network boundary only when you explicitly configure an external model or API.",
      },
      {
        question: "Which models, gateways, and runtimes are supported?",
        answer:
          "Clouisle supports local open-source models and services that expose standard interfaces, including DeepSeek, Qwen, Llama, and Mistral through Ollama, vLLM, or other OpenAI-compatible gateways. It can also connect to commercial APIs such as OpenAI, Anthropic, Gemini, and Azure OpenAI. Models and token quotas can be assigned by team, agent, and workflow.",
      },
      {
        question: "What can the knowledge base handle, and are answers traceable?",
        answer:
          "Bring documents, spreadsheets, manuals, meeting records, and internal system material into the knowledge base. Vector and full-text search provide citable, traceable context for answers. Supported formats and synchronization methods can be configured around your existing sources and deployment plan.",
      },
      {
        question: "How do agents, workflows, and existing business systems work together?",
        answer:
          "Agents understand goals, plan steps, retrieve knowledge, and call tools; workflows turn defined processes into repeatable steps. Clouisle can also connect to internal REST APIs, database queries, and file processing, import Skills from Git repositories, and join existing automation through Webhooks.",
      },
      {
        question: "How are team permissions managed, and how does Personal Agent fit in?",
        answer:
          "Clouisle uses the team as the resource boundary, with member roles, RBAC, SSO, API keys, and audit logs. Personal conversations, Memory, and drafts stay private by default until shared, and your Personal Agent collaborates across the team within your authorized permissions.",
      },
      {
        question: "Can the open-source edition be used commercially, and what support is available without a dedicated AI or DevOps team?",
        answer:
          "The Clouisle core platform is released under GPL-3.0. Teams may download, deploy, customize, and use it internally in commercial environments while complying with the license. You can start with the Community edition, choose Scenario Delivery & Support to get the first scenarios running, or contact Clouisle to evaluate Enterprise Services for private-network, compliance, multi-environment, or process-fit requirements.",
      },
    ],
  },
  plans: {
    title: "Bring Team Agents to your team",
    featuresTitle: "What's included",
    items: [
      {
        name: "Community",
        description: "For teams ready to self-host and operate the full open-source platform.",
        action: "Get started",
        href: "https://docs.clouisle.asia/self-host",
        secondaryAction: "Like Clouisle? Star us on GitHub",
        secondaryHref: "https://github.com/clouisle/Clouisle",
        features: [
          "Full open-source core (GPL-3.0, commercial use & customization)",
          "Visual Workflow orchestration, Agent Harness & isolated sandbox",
          "Collaborative team knowledge base, Agentic RAG & Memory",
          "Personal Agent & multi-model quota management",
          "Self-hosted via Docker Compose / Kubernetes with EN & ZH UI",
          "Documentation and GitHub community issue support",
        ],
      },
      {
        name: "Scenario Delivery",
        description: "Work with our FDE engineers to ship your first Team Agent scenarios end to end.",
        action: "Contact us",
        href: "https://kcn74mk3dg4m.feishu.cn/share/base/form/shrcnJTjTbFSYWXmokJjGA3dLUf",
        features: [
          "Forward Deployed Engineer (FDE) partnership to scope high-ROI workflows",
          "End-to-end delivery of your first 1–3 Team Agent & Workflow scenarios",
          "Team knowledge & Memory build: cleanup, chunking, permissions & evals",
          "Org & channel rollout: SSO, RBAC, and Feishu / WeChat integrations",
          "Production environment delivery: Docker Compose / Kubernetes / Helm",
          "Post-launch care: direct response channel, upgrade escort & quarterly reviews",
        ],
      },
      {
        name: "Enterprise Services",
        description: "Dedicated FDE engineers for private networks, compliance, and deep customization.",
        action: "Contact us",
        href: "https://kcn74mk3dg4m.feishu.cn/share/base/form/shrcnJTjTbFSYWXmokJjGA3dLUf",
        features: [
          "Dedicated Forward Deployed Engineer (FDE) embedded through delivery",
          "Air-gapped / private-network deployment & domestic-stack adaptation",
          "Compliance artifacts: SBOM, dependency licenses & data-flow documentation",
          "Custom engineering: internal system integrations, MCP / Skills & workflows",
          "Full source code delivery with complete customer ownership",
          "Team Agent workshops, enablement training, negotiated SLA & quarterly reviews",
        ],
      },
    ],
  },
  footer: {
    groups: [
      { title: "PRODUCT", links: ["RELEASE NOTES", "CLOUISLE", "CUE", "CLOUISLE SANDBOX"] },
      { title: "RESOURCES", links: ["HELP", "STATUS", "PRIVACY", "TERMS OF USE", "SECURITY"] },
      { title: "COMPANY", links: ["ABOUT US", "EARLY BIRDS PROGRAM"] },
      { title: "CONNECT", links: ["MAIL", "GITHUB"] },
    ],
  },
  productVideo: {
    close: "Close video",
    label: "Watch the video",
    videoLabel: "Clouisle product video",
  },
  notice: {
    message: "Your browser appears to use Chinese. View this page in Chinese?",
    action: "Switch to Chinese",
    close: "Dismiss",
  },
  language: {
    switchTo: "中文",
  },
  alt: {
    clouisleInterface: "Clouisle interface",
  },
};