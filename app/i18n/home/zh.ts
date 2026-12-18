import type { HomeTranslations } from "../types";

export const zh: HomeTranslations = {
  nav: {
    features: "新功能",
    security: "安全性",
    scenarios: "落地场景",
    docs: "文档",
  },
  mobile: {
    download: "联系我们",
  },
  hero: {
    tagline: "面向协同办公的 Team Agent",
    download: "预约演示",
    watchVideo: "观看视频",
  },
  useCases: {
    title: "不止个人提效\n更是 Team Agent",
    cases: [
      {
        title: "Workflow 与 Agent Harness。",
        description:
          "告别只会聊天的 Demo：Workflow 编排叠加可控 Agent Harness，安全沙箱执行、调用 Skills 与 MCP，关键节点人工审批。",
      },
      {
        title: "团队协同知识库与 Memory。",
        description:
          "把散落在文档、表格与飞书、微信的经验沉淀为团队知识库与 Memory，通过 Agentic RAG 混合检索可追溯，新人也能立刻上手。",
      },
      {
        title: "Personal Agent，代表你协作。",
        description:
          "每人拥有懂自己上下文与 Memory 的专属 Personal Agent，既处理个人事务，更代表本人参与跨人交接，打破个人与团队断层。",
      },
    ],
  },
  features: {
    title: "为团队协同办公而建",
    items: [
      {
        label: "Agent Harness",
        title:
          "内置安全沙箱、Skills 技能包执行与人工审批，Agent 可直接跑脚本、处理文件并交付结果，而非只给文字建议。",
      },
      {
        label: "团队知识库",
        title:
          "汇聚多格式文档、飞书与微信资料，支持 Agentic RAG 混合检索、重排与 Memory 沉淀，彻底告别知识散落与过时。",
      },
      {
        label: "多模型管理",
        title:
          "在一个入口统一管控本地与云端模型及团队配额，按场景自由切换最优模型，无需重搭已有流程。",
      },
      {
        label: "MCP & 工具",
        title:
          "连接内置工具、HTTP 接口、只读数据库、MCP 服务与 Skills，让 Agent 直接在团队现有业务系统里行动。",
      },
      {
        label: "Workflow 编排",
        title:
          "用直观的可视化画布串联 Agent、子流程、条件分支与审批节点，把跑通的业务固化为团队可复用的标准流程。",
      },
      {
        label: "Team & Personal Agent",
        title:
          "告别不可控的个人工具：个人 Memory 与 Personal Agent 默认私有，在 RBAC、SSO 与审计护栏内无缝融入团队协同。",
      },
    ],
    inClouisle: "在 Clouisle 中",
  },
  privacy: {
    title: "数据不出域　决策不离心",
    description1:
      "你可以将 Clouisle 部署在自己的服务器、私有云或 Kubernetes 集群中，决定数据存储在哪里、使用哪些模型、连接哪些工具，以及谁可以访问。智能体、知识库和工作流都运行在你掌控的基础设施内；是否连接外部模型或服务，也完全由你配置。",
    description2:
      "Clouisle 为团队提供 SSO、RBAC、API 密钥管理和审计日志等安全护栏，让 AI 在符合组织权限、网络边界和合规要求的环境中运行。",
    learnMore: "了解 Clouisle 如何保护你的数据",
    toggles: ["私有化部署", "网络隔离", "单点登录", "角色权限", "审计日志"],
    on: "开",
    off: "关",
  },
  faq: {
    eyebrow: "常见问题解答",
    title: "关于 Clouisle，你想了解的都在这里",
    description:
      "从产品定位、部署架构到模型、知识库、协作与商业支持，了解 Clouisle 如何适配不同团队的实际需求。",
    items: [
      {
        question: "Clouisle 是什么，相比个人 AI 工具或传统编排平台有什么不同？",
        answer:
          "很多团队用个人 AI 很快，但知识无法沉淀、私有数据不敢上云、编排出来的流程也停留在对话 Demo。Clouisle 是面向协同办公的开源 Team Agent 平台，将可视化 Workflow 与可控 Agent Harness（沙箱执行、Skills、MCP、人工审批）、团队协同知识库与 Memory，以及每人专属的 Personal Agent 融为一体，在私有化与权限护栏内真正打通个人提效与团队协同。",
      },

      {
        question: "Clouisle 支持哪些部署方式，能否原生分布式扩展？",
        answer:
          "Clouisle 支持部署在自有服务器、本地数据中心、私有云和 Kubernetes 集群中，可在多节点环境中根据访问量、任务量和模型服务负载扩展计算与执行能力。高可用、节点数量、存储和 GPU 规划需要结合你的现有基础设施与业务规模评估。",
      },
      {
        question: "敏感数据能否完全留在内网或物理隔离环境？",
        answer:
          "可以。配合本地模型、嵌入模型和向量数据库，Clouisle 可在无公网连接的内网或 Air-gapped 环境运行。只有你主动配置外部模型或 API 时，相关请求才会离开网络边界。",
      },
      {
        question: "支持哪些模型、模型网关和框架？",
        answer:
          "支持本地开源模型和兼容标准接口的模型服务，包括通过 Ollama、vLLM 或其他 OpenAI-compatible 网关接入 DeepSeek、Qwen、Llama、Mistral 等，也可连接 OpenAI、Anthropic、Gemini、Azure OpenAI 等商业 API。你可以按团队、智能体和工作流分配模型与 Token 配额。",
      },
      {
        question: "知识库能处理哪些资料，回答是否可追溯？",
        answer:
          "你可以将文档、表格、手册、会议记录和内部系统资料集中到知识库，通过向量检索与全文检索提供可引用、可追溯的上下文。实际支持的格式与同步方式可以按照现有数据源和部署方案配置。",
      },
      {
        question: "智能体、工作流和现有业务系统如何协同？",
        answer:
          "智能体负责理解目标、规划步骤、检索知识和调用工具；工作流负责把明确流程编排为可重复执行的步骤。Clouisle 还可以对接内部 REST API、数据库查询与文件处理，通过 Skills 导入 Git 仓库，并通过 Webhook 接入现有自动化链路。",
      },
      {
        question: "如何管理团队权限，Personal Agent 如何与团队协作共存？",
        answer:
          "Clouisle 以团队作为资源边界，支持成员角色、RBAC、SSO、API Key 与审计日志。个人会话、Memory 与草稿默认保持私有，准备好后再按权限共享到团队；Personal Agent 在你的授权边界内代表本人参与团队协作。",
      },

      {
        question: "开源版本能否商用，没有 AI 或 DevOps 团队能获得哪些支持？",
        answer:
          "Clouisle 核心平台基于 GPL-3.0 开源，团队可以在遵守许可证的前提下下载、部署、定制并在内部商业环境中使用。可以从社区版开始自助部署，也可以选择场景落地与支持，从业务流程出发把首批场景跑起来；有内网、合规、多环境治理或流程适配要求的组织可以联系 Clouisle 评估企业服务。",
      },
    ],
  },
  plans: {
    title: "把 Team Agent 引入你的团队",
    featuresTitle: "包含内容",
    items: [
      {
        name: "社区版",
        description: "适合具备自主部署与运维能力的团队，开箱体验完整核心能力。",
        action: "立即开始",
        href: "https://docs.clouisle.asia/self-host",
        secondaryAction: "喜欢 Clouisle？去 GitHub 点个 Star",
        secondaryHref: "https://github.com/clouisle/Clouisle",
        features: [
          "开源仓库全部核心能力（GPL-3.0，可商用与二次开发）",
          "完整 Workflow 编排、Agent Harness 与安全沙箱",
          "团队协同知识库、Agentic RAG 与 Memory 沉淀",
          "Personal Agent 与多模型配额管理",
          "支持 Docker Compose / K8s 自托管与中英双语界面",
          "官方文档与 GitHub 社区 Issue 支持",
        ],
      },
      {
        name: "场景落地与支持",
        description: "由 FDE 工程师协同业务团队，把首批 Team Agent 场景真正跑通上线。",
        action: "联系我们",
        href: "https://kcn74mk3dg4m.feishu.cn/share/base/form/shrcnJTjTbFSYWXmokJjGA3dLUf",
        features: [
          "FDE 工程师深度协同：从业务痛点梳理首批高价值场景",
          "首批 1–3 个 Team Agent 与 Workflow 场景端到端上线",
          "团队知识库与 Memory 构建：清洗、分块、权限映射与检索验收",
          "组织与渠道打通：SSO、RBAC 角色权限及飞书 / 微信接入",
          "生产环境交付：Docker Compose / Kubernetes / Helm",
          "上线后保障：专属响应渠道、版本升级护航与季度巡检",
        ],
      },
      {
        name: "企业服务",
        description: "配备专属 FDE 工程师，满足内网隔离、合规治理与深度定制需求。",
        action: "联系我们",
        href: "https://kcn74mk3dg4m.feishu.cn/share/base/form/shrcnJTjTbFSYWXmokJjGA3dLUf",
        features: [
          "专属 FDE（Forward Deployed Engineer）工程师全程跟进交付",
          "内网离线私有化部署与信创适配（国产 CPU / OS / 数据库）",
          "企业合规交付件：SBOM、依赖许可清单与完整数据流文档",
          "深度定制开发：业务系统对接、专属 MCP / Skills 与流程扩展",
          "完整源代码交付，客户拥有自主所有权与自由扩展权",
          "Team Agent 实战工作坊、团队培训、专属 SLA 与季度复盘",
        ],
      },
    ],
  },
  footer: {
    groups: [
      { title: "产品", links: ["发布说明", "Clouisle", "Cue", "Clouisle Sandbox"] },
      { title: "资源", links: ["帮助", "状态", "隐私", "使用条款", "安全"] },
      { title: "组织", links: ["关于我们", "早期用户计划"] },
      { title: "联系", links: ["邮箱", "GitHub"] },
    ],
  },
  productVideo: {
    close: "关闭视频",
    label: "观看视频",
    videoLabel: "Clouisle 产品视频",
  },
  notice: {
    message: "检测到您的浏览器语言是英文，要切换到英文版吗？",
    action: "切换到 English",
    close: "关闭",
  },
  language: {
    switchTo: "English",
  },
  alt: {
    clouisleInterface: "Clouisle 产品界面",
  },
};
