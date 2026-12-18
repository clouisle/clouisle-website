import type { Metadata } from "next";
import type { Locale } from "./i18n/translations";

export const SITE_URL = "https://clouisle.asia";
export const metadataBase = new URL(SITE_URL);
export const ASSET_BASE_URL = "https://rustfs-endpoint.yhnotes.com/clouisle/clouisle-assets";

export function assetUrl(path: string) {
  return `${ASSET_BASE_URL}/${path}`;
}

export const siteMetadata: Record<
  Locale,
  {
    title: string;
    description: string;
    ogLocale: string;
    imageAlt: string;
    ogImage: string;
    keywords: string[];
    featureList: string[];
  }
> = {
  en: {
    title: "Open-Source Team Agent Platform for Collaborative Work",
    description:
      "Clouisle is an open-source, self-hosted Team Agent platform combining Workflow orchestration & Agent Harness, collaborative team knowledge & memory, and Personal Agent.",
    ogLocale: "en_US",
    imageAlt: "Clouisle open-source Team Agent platform",
    ogImage: assetUrl("og-en.svg"),
    keywords: [
      "Team Agent",
      "open-source Team Agent platform",
      "Agent Harness",
      "AI workflow orchestration",
      "Personal Agent",
      "collaborative AI knowledge base",
      "self-hosted AI platform",
      "enterprise AI security",
      "MCP",
    ],
    featureList: [
      "Team Agent Collaboration",
      "Visual Workflow Orchestration & Agent Harness",
      "Collaborative Team Knowledge Base & Memory",
      "Personal Agent",
      "Model Management & Permissions",
      "MCP, Tool & Messaging Integrations",
      "Private Cloud & Kubernetes Deployment",
      "SSO, RBAC & Audit Logs",
    ],
  },
  zh: {
    title: "开源 Team Agent 协同办公平台｜Workflow 编排与 Agent Harness",
    description:
      "Clouisle 是面向协同办公的开源 Team Agent 平台，融合 Workflow 编排与 Agent Harness、团队协同知识库与 Memory 沉淀，以及每人专属的 Personal Agent，支持私有化部署。",
    ogLocale: "zh_CN",
    imageAlt: "Clouisle 开源 Team Agent 协同办公平台",
    ogImage: assetUrl("og-zh.svg"),
    keywords: [
      "Team Agent",
      "开源Team Agent平台",
      "协同办公AI",
      "Agent Harness",
      "Workflow编排",
      "Personal Agent",
      "团队协同知识库",
      "私有化部署AI平台",
      "数据不出域",
    ],
    featureList: [
      "Team Agent 团队协同办公",
      "Workflow 可视化编排与 Agent Harness",
      "团队协同知识库与 Memory 沉淀",
      "Personal Agent",
      "多模型管理与权限配额",
      "MCP、工具与飞书/微信连接",
      "私有云与 Kubernetes 部署",
      "SSO、RBAC 与审计日志",
    ],
  },
};

export const pageSeoMetadata: Record<
  Locale,
  Record<string, { title: string; description: string; keywords: string[] }>
> = {
  en: {
    security: {
      title: "Security & Enterprise Guardrails",
      description:
        "Learn how Clouisle protects enterprise data with private deployment, network isolation, SSO, role-based access control (RBAC), and verifiable audit logs.",
      keywords: [
        "enterprise AI security",
        "self-hosted AI guardrails",
        "AI SSO",
        "AI RBAC",
        "AI audit logs",
        "Kubernetes AI security",
      ],
    },
    privacy: {
      title: "Privacy & Data Sovereignty",
      description:
        "Clouisle privacy policy: your data stays in your domain, your infrastructure, and under your control. Zero mandatory third-party data forwarding.",
      keywords: [
        "data sovereignty AI",
        "private AI privacy policy",
        "self-hosted AI compliance",
        "data stays in domain",
      ],
    },
    terms: {
      title: "Terms of Use",
      description:
        "Terms of use and open-source licensing guidelines for Clouisle, the self-hosted AI workspace for teams.",
      keywords: ["Clouisle terms of use", "open source license", "GPL-3.0 AI platform"],
    },
    help: {
      title: "Help & Documentation",
      description:
        "Clouisle help center: deployment guides, agent configuration, knowledge base setup, and answers to common questions about your self-hosted AI workspace.",
      keywords: [
        "Clouisle help",
        "Clouisle documentation",
        "self-hosted AI setup",
        "AI agent configuration",
      ],
    },
    about: {
      title: "About Clouisle",
      description:
        "Learn about Clouisle's mission: building an open-source Team Agent platform where people, workflows, team knowledge, and Personal Agents collaborate securely.",
      keywords: [
        "about Clouisle",
        "Team Agent",
        "Personal Agent",
        "human AI collaboration",
        "open source AI platform",
      ],
    },
    scenarios: {
      title: "Team Agent Scenarios for Collaborative Work",
      description:
        "Explore how Clouisle applies Workflow orchestration, Agent Harness, collaborative team knowledge, and Personal Agents across real team workflows.",
      keywords: [
        "Team Agent scenarios",
        "collaborative AI office",
        "Agent Harness use case",
        "AI workflow orchestration",
        "team knowledge base",
      ],
    },
  },
  zh: {
    security: {
      title: "安全与企业合规护栏",
      description:
        "了解 Clouisle 如何通过私有化部署、网络隔离、单点登录（SSO）、角色权限控制（RBAC）和审计日志保障企业 AI 数据安全与合规。",
      keywords: [
        "企业AI安全",
        "私有化AI安全护栏",
        "AI单点登录SSO",
        "AI角色权限RBAC",
        "AI审计日志",
        "Kubernetes安全",
      ],
    },
    privacy: {
      title: "隐私政策与数据不出域",
      description:
        "Clouisle 隐私政策：数据不出域、决策不离心。工作空间完全运行在您自控的基础设施中，绝不强制向外部第三方转发数据。",
      keywords: [
        "数据不出域",
        "私有化AI隐私政策",
        "企业AI数据主权",
        "本地化AI安全合规",
      ],
    },
    terms: {
      title: "使用条款",
      description:
        "Clouisle 开源 AI 工作空间的使用条款与开源许可证说明，明确个人使用、团队协作及企业部署规范。",
      keywords: ["Clouisle使用条款", "开源许可证", "GPL-3.0开源协议"],
    },
    help: {
      title: "帮助与文档",
      description:
        "Clouisle 帮助中心：快速上手指引、私有化部署教程、智能体配置与企业知识库接入常见问题解答。",
      keywords: [
        "Clouisle使用帮助",
        "Clouisle文档",
        "私有化AI部署教程",
        "企业知识库配置",
      ],
    },
    about: {
      title: "关于 Clouisle",
      description:
        "了解 Clouisle：面向协同办公的开源 Team Agent 平台，让 Workflow 编排、Agent Harness、团队知识沉淀与 Personal Agent 在安全可控的环境中并肩协作。",
      keywords: [
        "关于Clouisle",
        "Team Agent",
        "Personal Agent",
        "人机协作",
        "开源协同办公AI",
      ],
    },
    scenarios: {
      title: "Team Agent 协同办公落地场景",
      description:
        "了解 Clouisle 如何将 Workflow 编排、Agent Harness、团队协同知识库与 Personal Agent 落地到真实团队办公流程中。",
      keywords: [
        "Team Agent场景",
        "协同办公AI",
        "Agent Harness落地",
        "Workflow工作流编排",
        "团队知识库沉淀",
      ],
    },
  },
};

export function localizedPath(lang: Locale, path: string) {
  return `/${lang}${path === "/" ? "" : path}`;
}

export function localizedAlternates(lang: Locale, path: string) {
  return {
    canonical: localizedPath(lang, path),
    languages: {
      en: localizedPath("en", path),
      "zh-CN": localizedPath("zh", path),
      "x-default": localizedPath("en", path),
    },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function compactDescription(value: string, maxLength = 160) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}
export function localizedPageMetadata(
  lang: Locale,
  title: string,
  description: string,
  path: string,
  keywords?: string[],
  image?: { url: string; alt?: string },
): Metadata {
  const absoluteTitle = `${title} | Clouisle`;
  const site = siteMetadata[lang];
  const ogImageUrl = image?.url ?? site.ogImage;
  const ogImageAlt = image?.alt ?? site.imageAlt;

  return {
    title: { absolute: absoluteTitle },
    description,
    keywords,
    alternates: localizedAlternates(lang, path),
    openGraph: {
      title: absoluteTitle,
      description,
      siteName: "Clouisle",
      locale: site.ogLocale,
      type: "website",
      url: absoluteUrl(localizedPath(lang, path)),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export const CONTACT_URL =
  "https://kcn74mk3dg4m.feishu.cn/share/base/form/shrcnJTjTbFSYWXmokJjGA3dLUf";
